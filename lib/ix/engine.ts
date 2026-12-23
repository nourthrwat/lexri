/*
 * A small runtime for the Webflow Interactions (IX2) used on lexri.com.
 *
 * It reads the same interaction data Webflow exported (lib/ix/data.json) and
 * plays it against the page markup, which keeps the original data-w-id
 * attributes and class names. Only the event and action types the site uses
 * are implemented.
 */
import rawData from "./data.json";

type Target = {
  id?: string;
  selector?: string;
  useEventTarget?: boolean | "CHILDREN" | "SIBLINGS" | "PARENT";
  appliesTo?: string;
};

type ItemConfig = {
  delay: number;
  duration: number;
  easing: string;
  target: Target;
  value?: number | string;
  xValue?: number | null;
  yValue?: number | null;
  zValue?: number | null;
  xUnit?: string;
  yUnit?: string;
  zUnit?: string;
  widthValue?: number;
  heightValue?: number;
  widthUnit?: string;
  heightUnit?: string;
  rValue?: number;
  gValue?: number;
  bValue?: number;
  aValue?: number;
};

type ActionItem = { id: string; actionTypeId: string; config: ItemConfig };
type ActionList = {
  id: string;
  title?: string;
  useFirstGroupAsInitialState?: boolean;
  actionItemGroups?: { actionItems: ActionItem[] }[];
  continuousParameterGroups?: {
    id: string;
    type: string;
    continuousActionGroups: { keyframe: number; actionItems: ActionItem[] }[];
  }[];
};

type ContinuousConfig = {
  continuousParameterGroupId: string;
  selectedAxis?: "X_AXIS" | "Y_AXIS";
  basedOn?: "VIEWPORT" | "ELEMENT";
  reverse?: boolean;
  smoothing?: number;
  restingState?: number;
  startsEntering?: boolean;
  startsExiting?: boolean;
};

type IxEvent = {
  id: string;
  eventTypeId: string;
  action: {
    actionTypeId: string;
    config: { actionListId?: string; autoStopEventId?: string; delay?: number };
  };
  mediaQueries?: string[];
  target: Target;
  config:
    | {
        loop?: boolean;
        scrollOffsetValue?: number | null;
        scrollOffsetUnit?: string | null;
        delay?: number | null;
      }
    | ContinuousConfig[];
};

const data = rawData as unknown as {
  events: Record<string, IxEvent>;
  actionLists: Record<string, ActionList>;
};

/* ------------------------------------------------------------------ easing */

const BEZIERS: Record<string, [number, number, number, number]> = {
  ease: [0.25, 0.1, 0.25, 1],
  easeIn: [0.42, 0, 1, 1],
  easeOut: [0, 0, 0.58, 1],
  easeInOut: [0.42, 0, 0.58, 1],
  inQuad: [0.55, 0.085, 0.68, 0.53],
  outQuad: [0.25, 0.46, 0.45, 0.94],
  inOutQuad: [0.455, 0.03, 0.515, 0.955],
  inCubic: [0.55, 0.055, 0.675, 0.19],
  outCubic: [0.215, 0.61, 0.355, 1],
  inOutCubic: [0.645, 0.045, 0.355, 1],
  inQuart: [0.895, 0.03, 0.685, 0.22],
  outQuart: [0.165, 0.84, 0.44, 1],
  inOutQuart: [0.77, 0, 0.175, 1],
  inQuint: [0.755, 0.05, 0.855, 0.06],
  outQuint: [0.23, 1, 0.32, 1],
  inOutQuint: [0.86, 0, 0.07, 1],
  inSine: [0.47, 0, 0.745, 0.715],
  outSine: [0.39, 0.575, 0.565, 1],
  inOutSine: [0.445, 0.05, 0.55, 0.95],
  inExpo: [0.95, 0.05, 0.795, 0.035],
  outExpo: [0.19, 1, 0.22, 1],
  inOutExpo: [1, 0, 0, 1],
  inCirc: [0.6, 0.04, 0.98, 0.335],
  outCirc: [0.075, 0.82, 0.165, 1],
  inOutCirc: [0.785, 0.135, 0.15, 0.86],
};

export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx;
  const cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      if (Math.abs(e) < 1e-6) break;
      const d = dx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    let lo = 0,
      hi = 1;
    if (Math.abs(sx(t) - x) > 1e-5) {
      t = x;
      for (let i = 0; i < 30; i++) {
        const v = sx(t);
        if (Math.abs(v - x) < 1e-6) break;
        if (v < x) lo = t;
        else hi = t;
        t = (lo + hi) / 2;
      }
    }
    return sy(t);
  };
}

const easeCache = new Map<string, (t: number) => number>();
function easing(name: string): (t: number) => number {
  if (!name || name === "linear") return (t) => t;
  let f = easeCache.get(name);
  if (!f) {
    const b = BEZIERS[name];
    f = b ? bezier(...b) : (t: number) => t;
    easeCache.set(name, f);
  }
  return f;
}

/* -------------------------------------------------------- element state */

type Len = { v: number; u: string };
type ElState = {
  move: [Len, Len, Len];
  scale: [number, number, number];
  rotate: [Len, Len, Len];
  transformTouched: boolean;
  opacity?: number;
};

const states = new WeakMap<Element, ElState>();
/** Inline styles of every element the engine touched, to restore on page change. */
const touched = new Map<HTMLElement, string>();
function remember(el: HTMLElement) {
  if (!touched.has(el)) touched.set(el, el.getAttribute("style") ?? "");
}

function stateOf(el: Element): ElState {
  let s = states.get(el);
  if (!s) {
    s = {
      move: [
        { v: 0, u: "px" },
        { v: 0, u: "px" },
        { v: 0, u: "px" },
      ],
      scale: [1, 1, 1],
      rotate: [
        { v: 0, u: "deg" },
        { v: 0, u: "deg" },
        { v: 0, u: "deg" },
      ],
      transformTouched: false,
    };
    states.set(el, s);
  }
  return s;
}

function unit(u: string | undefined, fallback: string) {
  if (!u) return fallback;
  const l = u.toLowerCase();
  return l === "%" ? "%" : l;
}

function writeTransform(el: HTMLElement, s: ElState) {
  const m = s.move,
    sc = s.scale,
    r = s.rotate;
  el.style.transform =
    `translate3d(${m[0].v}${m[0].u}, ${m[1].v}${m[1].u}, ${m[2].v}${m[2].u}) ` +
    `scale3d(${sc[0]}, ${sc[1]}, ${sc[2]}) ` +
    `rotateX(${r[0].v}${r[0].u}) rotateY(${r[1].v}${r[1].u}) rotateZ(${r[2].v}${r[2].u}) skew(0, 0)`;
  if (r[0].v || r[1].v) el.style.transformStyle = "preserve-3d";
}

/* ------------------------------------------------------------ tweening */

type Tween = {
  el: HTMLElement;
  key: string; // what it animates, for cancellation
  owner: string; // action list id, for auto-stop
  start: number;
  duration: number;
  ease: (t: number) => number;
  apply: (p: number) => void;
  cancelled?: boolean;
};

let tweens: Tween[] = [];
let raf = 0;
let continuousTick: (() => void)[] = [];

function loop(now: number) {
  raf = 0;
  const current = tweens;
  tweens = [];
  for (const t of current) {
    if (t.cancelled) continue;
    if (now < t.start) {
      tweens.push(t);
      continue;
    }
    const p = t.duration <= 0 ? 1 : Math.min(1, (now - t.start) / t.duration);
    t.apply(t.ease(p));
    if (p < 1) tweens.push(t);
  }
  continuousTick.forEach((f) => f());
  if (tweens.length || continuousTick.length) raf = requestAnimationFrame(loop);
}

function kick() {
  if (!raf) raf = requestAnimationFrame(loop);
}

function addTween(t: Tween) {
  for (const x of tweens) if (x.el === t.el && x.key === t.key) x.cancelled = true;
  tweens.push(t);
  kick();
}

function stopOwner(owner: string, el?: Element) {
  for (const t of tweens) {
    if (t.owner === owner && (!el || el === t.el || el.contains(t.el))) t.cancelled = true;
  }
}

/* ------------------------------------------------------- target lookup */

function byWid(id: string): HTMLElement[] {
  const wid = id.includes("|") ? id.split("|")[1] : id;
  return Array.from(document.querySelectorAll<HTMLElement>(`[data-w-id="${wid}"]`));
}

function resolveTargets(t: Target, eventEl: HTMLElement | null): HTMLElement[] {
  if (t.useEventTarget === true && !t.selector) return eventEl ? [eventEl] : [];
  if (t.useEventTarget === "CHILDREN" && eventEl && t.selector)
    return Array.from(eventEl.querySelectorAll<HTMLElement>(t.selector));
  if (t.useEventTarget === "SIBLINGS" && eventEl && t.selector)
    return Array.from(eventEl.parentElement?.children ?? []).filter(
      (c): c is HTMLElement => c !== eventEl && c.matches(t.selector!),
    );
  if (t.useEventTarget === "PARENT" && eventEl && t.selector) {
    const p = eventEl.parentElement?.closest<HTMLElement>(t.selector);
    return p ? [p] : [];
  }
  if (t.id) return byWid(t.id);
  if (t.selector) return Array.from(document.querySelectorAll<HTMLElement>(t.selector));
  return [];
}

/* --------------------------------------------------- applying an item */

function cssLen(v: number | undefined | null, u: string | undefined) {
  return v == null ? null : { v, u: unit(u, "px") };
}

function readColor(el: HTMLElement, prop: "backgroundColor" | "color" | "borderColor") {
  const c = getComputedStyle(el)[prop];
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return [0, 0, 0, 0];
  const p = m[1].split(",").map((x) => parseFloat(x));
  return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Build the from->to function for one action item on one element. */
function prepare(item: ActionItem, el: HTMLElement): ((p: number) => void) | null {
  remember(el);
  const c = item.config;
  const s = stateOf(el);
  switch (item.actionTypeId) {
    case "STYLE_OPACITY": {
      const from = s.opacity ?? parseFloat(getComputedStyle(el).opacity || "1");
      const to = Number(c.value);
      return (p) => {
        s.opacity = lerp(from, to, p);
        el.style.opacity = String(s.opacity);
      };
    }
    case "TRANSFORM_MOVE":
    case "TRANSFORM_ROTATE": {
      const isRot = item.actionTypeId === "TRANSFORM_ROTATE";
      const arr = isRot ? s.rotate : s.move;
      const def = isRot ? "deg" : "px";
      const dest = [cssLen(c.xValue, c.xUnit), cssLen(c.yValue, c.yUnit), cssLen(c.zValue, c.zUnit)];
      const from = arr.map((x) => ({ ...x }));
      return (p) => {
        dest.forEach((d, i) => {
          if (!d) return;
          const u = d.u || def;
          const f = from[i].u === u || from[i].v === 0 ? from[i].v : 0;
          arr[i] = { v: lerp(f, d.v, p), u };
        });
        s.transformTouched = true;
        writeTransform(el, s);
      };
    }
    case "TRANSFORM_SCALE": {
      const dest = [c.xValue, c.yValue, c.zValue];
      const from = [...s.scale] as [number, number, number];
      return (p) => {
        dest.forEach((d, i) => {
          if (d == null) return;
          s.scale[i] = lerp(from[i], d, p);
        });
        s.transformTouched = true;
        writeTransform(el, s);
      };
    }
    case "STYLE_SIZE": {
      const fns: ((p: number) => void)[] = [];
      for (const dim of ["width", "height"] as const) {
        const val = dim === "width" ? c.widthValue : c.heightValue;
        const u = dim === "width" ? c.widthUnit : c.heightUnit;
        const isAuto = (u || "").toUpperCase() === "AUTO";
        if (val == null && !isAuto) continue;
        const rect = el.getBoundingClientRect();
        const fromPx = dim === "width" ? rect.width : rect.height;
        if (isAuto) {
          const prev = el.style[dim];
          el.style[dim] = "auto";
          const target = dim === "width" ? el.getBoundingClientRect().width : el.scrollHeight;
          el.style[dim] = prev;
          fns.push((p) => {
            el.style[dim] = p >= 1 ? "auto" : `${lerp(fromPx, target, p)}px`;
          });
        } else {
          const tu = unit(u, "px");
          let fromV = fromPx;
          if (tu === "%") {
            const parent = el.offsetParent as HTMLElement | null;
            const base = parent
              ? dim === "width"
                ? parent.clientWidth
                : parent.clientHeight
              : dim === "width"
                ? window.innerWidth
                : window.innerHeight;
            fromV = base ? (fromPx / base) * 100 : 0;
          } else if (tu === "vh") fromV = (fromPx / window.innerHeight) * 100;
          else if (tu === "vw") fromV = (fromPx / window.innerWidth) * 100;
          fns.push((p) => {
            el.style[dim] = `${lerp(fromV, val as number, p)}${tu}`;
          });
        }
      }
      return fns.length ? (p) => fns.forEach((f) => f(p)) : null;
    }
    case "STYLE_BACKGROUND_COLOR":
    case "STYLE_TEXT_COLOR":
    case "STYLE_BORDER": {
      const prop =
        item.actionTypeId === "STYLE_BACKGROUND_COLOR"
          ? "backgroundColor"
          : item.actionTypeId === "STYLE_TEXT_COLOR"
            ? "color"
            : "borderColor";
      const from = readColor(el, prop);
      const to = [c.rValue ?? 0, c.gValue ?? 0, c.bValue ?? 0, c.aValue ?? 1];
      return (p) => {
        const v = from.map((f, i) => lerp(f, to[i], p));
        el.style[prop] = `rgba(${Math.round(v[0])}, ${Math.round(v[1])}, ${Math.round(v[2])}, ${v[3]})`;
      };
    }
    case "GENERAL_DISPLAY":
      return (p) => {
        if (p >= 1) el.style.display = String(c.value);
      };
    case "PLUGIN_LOTTIE": {
      const anim = (el as HTMLElement & { __wfLottie?: LottieLike }).__wfLottie;
      if (!anim) return null;
      const total = anim.totalFrames || 1;
      const from = anim.currentFrame ?? 0;
      const to = (Number(c.value) / 100) * (total - 1);
      return (p) => anim.goToAndStop(lerp(from, to, p), true);
    }
    default:
      return null;
  }
}

export type LottieLike = {
  totalFrames: number;
  currentFrame: number;
  goToAndStop: (v: number, isFrame?: boolean) => void;
};

function itemKey(item: ActionItem) {
  return item.actionTypeId;
}

/* ------------------------------------------------------- action lists */

function applyInstant(items: ActionItem[], eventEl: HTMLElement | null) {
  for (const item of items) {
    for (const el of resolveTargets(item.config.target, eventEl)) {
      const f = prepare(item, el);
      f?.(1);
    }
  }
}

function playGroups(
  list: ActionList,
  eventEl: HTMLElement | null,
  startIndex: number,
  firstDelay: number,
  onEnd?: () => void,
) {
  const groups = list.actionItemGroups ?? [];
  const runGroup = (gi: number, extraDelay: number) => {
    if (gi >= groups.length) {
      onEnd?.();
      return;
    }
    const items = groups[gi].actionItems;
    const now = performance.now();
    let longest = 0;
    const pending: { tween: Tween; item: ActionItem }[] = [];
    for (const item of items) {
      const c = item.config;
      const dur = item.actionTypeId === "GENERAL_DISPLAY" ? 0 : c.duration;
      longest = Math.max(longest, (c.delay || 0) + dur);
      for (const el of resolveTargets(c.target, eventEl)) {
        const tween: Tween = {
          el,
          key: itemKey(item),
          owner: list.id,
          start: now + extraDelay + (c.delay || 0),
          duration: dur,
          ease: easing(c.easing),
          apply: () => {},
        };
        let fn: ((p: number) => void) | null | undefined;
        tween.apply = (p) => {
          // capture the "from" values when the item actually starts
          if (fn === undefined) fn = prepare(item, el);
          fn?.(p);
        };
        pending.push({ tween, item });
      }
    }
    pending.forEach(({ tween }) => addTween(tween));
    const timer = window.setTimeout(() => runGroup(gi + 1, 0), extraDelay + longest);
    timers.push(timer);
  };
  runGroup(startIndex, firstDelay);
}

let timers: number[] = [];

function runAction(ev: IxEvent, eventEl: HTMLElement | null) {
  const listId = ev.action.config.actionListId;
  const list = listId ? data.actionLists[listId] : undefined;
  if (!list?.actionItemGroups?.length) return;
  if (ev.action.config.autoStopEventId) {
    const other = data.events[ev.action.config.autoStopEventId];
    const otherList = other?.action.config.actionListId;
    if (otherList) stopOwner(otherList, eventEl ?? undefined);
  }
  const cfg = Array.isArray(ev.config) ? {} : ev.config;
  const start = list.useFirstGroupAsInitialState ? 1 : 0;
  const delay = ev.action.actionTypeId === "SLIDE_EFFECT" ? cfg.delay || 0 : 0;
  const loopIt = !!cfg.loop;
  const play = () => playGroups(list, eventEl, start, delay, loopIt && alive ? () => alive && play() : undefined);
  play();
}

/* ------------------------------------------------------- breakpoints */

function mediaKey() {
  const w = window.innerWidth;
  if (w >= 992) return "main";
  if (w >= 768) return "medium";
  if (w >= 480) return "small";
  return "tiny";
}

function activeHere(ev: IxEvent) {
  return !ev.mediaQueries || ev.mediaQueries.includes(mediaKey());
}

/* ------------------------------------------------------- event wiring */

function eventElements(ev: IxEvent): HTMLElement[] {
  const t = ev.target;
  if (t.appliesTo === "PAGE") return [];
  if (t.selector) return Array.from(document.querySelectorAll<HTMLElement>(t.selector));
  if (t.id) return byWid(t.id);
  return [];
}

let cleanups: (() => void)[] = [];
let alive = false;

function initialState(ev: IxEvent, els: (HTMLElement | null)[]) {
  const listId = ev.action.config.actionListId;
  const list = listId ? data.actionLists[listId] : undefined;
  if (!list?.useFirstGroupAsInitialState || !list.actionItemGroups?.length) return;
  for (const el of els) applyInstant(list.actionItemGroups[0].actionItems, el);
}

function scrollIntoView(ev: IxEvent, els: HTMLElement[]) {
  const cfg = Array.isArray(ev.config) ? {} : ev.config;
  const offset = cfg.scrollOffsetValue || 0;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        runAction(ev, e.target as HTMLElement);
      }
    },
    { rootMargin: `0px 0px -${offset}% 0px`, threshold: 0 },
  );
  els.forEach((el) => io.observe(el));
  cleanups.push(() => io.disconnect());
}

function hover(ev: IxEvent, els: HTMLElement[], type: "mouseenter" | "mouseleave") {
  for (const el of els) {
    const h = () => runAction(ev, el);
    el.addEventListener(type, h);
    cleanups.push(() => el.removeEventListener(type, h));
  }
}

const clickCount = new WeakMap<Element, number>();
function clicks(first: IxEvent | undefined, second: IxEvent | undefined, els: HTMLElement[]) {
  for (const el of els) {
    const h = () => {
      const n = (clickCount.get(el) || 0) + 1;
      clickCount.set(el, n);
      const ev = n % 2 === 1 ? first : second;
      if (ev && activeHere(ev)) runAction(ev, el);
    };
    el.addEventListener("click", h);
    cleanups.push(() => el.removeEventListener("click", h));
  }
}

/** Set one continuous action item to the value between keyframe configs a and b. */
function applyBetween(type: string, a: ItemConfig, b: ItemConfig, t: number, el: HTMLElement) {
  remember(el);
  const s = stateOf(el);
  switch (type) {
    case "STYLE_OPACITY":
      el.style.opacity = String(lerp(Number(a.value), Number(b.value), t));
      return;
    case "TRANSFORM_MOVE":
    case "TRANSFORM_ROTATE": {
      const arr = type === "TRANSFORM_MOVE" ? s.move : s.rotate;
      const def = type === "TRANSFORM_MOVE" ? "px" : "deg";
      (["xValue", "yValue", "zValue"] as const).forEach((k, i) => {
        const uk = (["xUnit", "yUnit", "zUnit"] as const)[i];
        if (a[k] == null && b[k] == null) return;
        arr[i] = { v: lerp(a[k] ?? 0, b[k] ?? 0, t), u: unit(b[uk] ?? a[uk], def) };
      });
      writeTransform(el, s);
      return;
    }
    case "TRANSFORM_SCALE":
      (["xValue", "yValue", "zValue"] as const).forEach((k, i) => {
        if (a[k] == null && b[k] == null) return;
        s.scale[i] = lerp(a[k] ?? 1, b[k] ?? 1, t);
      });
      writeTransform(el, s);
      return;
    case "STYLE_BACKGROUND_COLOR":
    case "STYLE_TEXT_COLOR":
    case "STYLE_BORDER": {
      const prop =
        type === "STYLE_BACKGROUND_COLOR" ? "backgroundColor" : type === "STYLE_TEXT_COLOR" ? "color" : "borderColor";
      const r = lerp(a.rValue ?? 0, b.rValue ?? 0, t);
      const g = lerp(a.gValue ?? 0, b.gValue ?? 0, t);
      const bl = lerp(a.bValue ?? 0, b.bValue ?? 0, t);
      const al = lerp(a.aValue ?? 1, b.aValue ?? 1, t);
      el.style[prop] = `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(bl)}, ${al})`;
      return;
    }
  }
}

/** Apply every continuous track of a parameter group at progress p (0..100). */
function continuousApply(list: ActionList, groupId: string, p: number, eventEl: HTMLElement | null) {
  const group = list.continuousParameterGroups?.find((g) => g.id === groupId);
  if (!group) return;
  const tracks = new Map<string, { k: number; item: ActionItem }[]>();
  for (const kg of group.continuousActionGroups) {
    for (const item of kg.actionItems) {
      const key = item.actionTypeId + JSON.stringify(item.config.target);
      if (!tracks.has(key)) tracks.set(key, []);
      tracks.get(key)!.push({ k: kg.keyframe, item });
    }
  }
  for (const frames of tracks.values()) {
    frames.sort((x, y) => x.k - y.k);
    let a = frames[0];
    let b = frames[frames.length - 1];
    if (p <= frames[0].k) b = a = frames[0];
    else if (p >= b.k) a = b;
    else {
      for (const f of frames) if (f.k <= p) a = f;
      for (let i = frames.length - 1; i >= 0; i--) if (frames[i].k >= p) b = frames[i];
    }
    const span = b.k - a.k;
    const local = span > 0 ? (p - a.k) / span : 1;
    const t = easing(b.item.config.easing)(Math.max(0, Math.min(1, local)));
    for (const el of resolveTargets(a.item.config.target, eventEl)) {
      applyBetween(a.item.actionTypeId, a.item.config, b.item.config, t, el);
    }
  }
}

function continuous(ev: IxEvent, eventEls: (HTMLElement | null)[]) {
  const listId = ev.action.config.actionListId;
  const list = listId ? data.actionLists[listId] : undefined;
  if (!list?.continuousParameterGroups) return;
  const cfgs = (Array.isArray(ev.config) ? ev.config : []) as ContinuousConfig[];
  for (const eventEl of eventEls) {
    for (const cfg of cfgs) {
      const group = list.continuousParameterGroups.find((g) => g.id === cfg.continuousParameterGroupId);
      if (!group || !group.continuousActionGroups.length) continue;
      const smoothing = Math.min(cfg.smoothing ?? 0, 99);
      const factor = 1 - smoothing / 100;
      // Webflow starts mouse-driven actions at 0 until the mouse moves
      let target = 0;
      let current: number | null = null;
      const measure = (): number | null => {
        if (group.type === "SCROLL_PROGRESS" && ev.eventTypeId === "PAGE_SCROLL") {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          return max > 0 ? (window.scrollY / max) * 100 : 0;
        }
        if (group.type === "SCROLL_PROGRESS" && eventEl) {
          const r = eventEl.getBoundingClientRect();
          const vh = window.innerHeight;
          const start = cfg.startsEntering ? vh : 0;
          const end = cfg.startsExiting ? 0 : -r.height;
          const total = start - end;
          return total ? Math.max(0, Math.min(100, ((start - r.top) / total) * 100)) : 0;
        }
        return null;
      };
      if (group.type === "MOUSE_X" || group.type === "MOUSE_Y") {
        const axisX = group.type === "MOUSE_X";
        const onMove = (e: MouseEvent) => {
          let v: number;
          if (cfg.basedOn === "ELEMENT" && eventEl) {
            const r = eventEl.getBoundingClientRect();
            v = axisX ? ((e.clientX - r.left) / r.width) * 100 : ((e.clientY - r.top) / r.height) * 100;
          } else {
            v = axisX ? (e.clientX / window.innerWidth) * 100 : (e.clientY / window.innerHeight) * 100;
          }
          v = Math.max(0, Math.min(100, v));
          target = cfg.reverse ? 100 - v : v;
        };
        const onLeave = () => {
          target = cfg.restingState ?? 50;
        };
        const host: HTMLElement | Document = cfg.basedOn === "ELEMENT" && eventEl ? eventEl : document;
        host.addEventListener("mousemove", onMove as EventListener);
        (cfg.basedOn === "ELEMENT" && eventEl ? eventEl : document.documentElement).addEventListener(
          "mouseleave",
          onLeave,
        );
        cleanups.push(() => {
          host.removeEventListener("mousemove", onMove as EventListener);
          (cfg.basedOn === "ELEMENT" && eventEl ? eventEl : document.documentElement).removeEventListener(
            "mouseleave",
            onLeave,
          );
        });
      }
      const tick = () => {
        const m = measure();
        if (m != null) target = m;
        if (current == null) current = target;
        else current += (target - current) * factor;
        if (Math.abs(target - current) < 0.01) current = target;
        continuousApply(list, group.id, current, eventEl);
      };
      tick();
      continuousTick.push(tick);
      kick();
    }
  }
}

/* ------------------------------------------------------------- public */

export function initInteractions(pageId: string | undefined) {
  destroyInteractions();
  alive = true;
  const events = Object.values(data.events);

  for (const ev of events) {
    const isPage = ev.target.appliesTo === "PAGE";
    if (isPage && ev.target.id !== pageId) continue;
    if (!activeHere(ev)) continue;
    const els = isPage ? [] : eventElements(ev);
    if (!isPage && !els.length) continue;

    switch (ev.eventTypeId) {
      case "SCROLL_INTO_VIEW":
        initialState(ev, els);
        scrollIntoView(ev, els);
        break;
      case "MOUSE_OVER":
        initialState(ev, els);
        hover(ev, els, "mouseenter");
        break;
      case "MOUSE_OUT":
        hover(ev, els, "mouseleave");
        break;
      case "MOUSE_CLICK": {
        initialState(ev, els);
        const second = events.find(
          (e) =>
            e.eventTypeId === "MOUSE_SECOND_CLICK" &&
            e.target.selector === ev.target.selector &&
            e.target.id === ev.target.id,
        );
        clicks(ev, second, els);
        break;
      }
      case "PAGE_START":
        initialState(ev, [null]);
        runAction(ev, null);
        break;
      case "PAGE_FINISH": {
        initialState(ev, [null]);
        const go = () => runAction(ev, null);
        if (document.readyState === "complete") go();
        else {
          window.addEventListener("load", go, { once: true });
          cleanups.push(() => window.removeEventListener("load", go));
        }
        break;
      }
      case "NAVBAR_OPEN":
      case "NAVBAR_CLOSE": {
        if (ev.eventTypeId === "NAVBAR_OPEN") initialState(ev, els);
        const name = ev.eventTypeId === "NAVBAR_OPEN" ? "wf:navbar-open" : "wf:navbar-close";
        for (const el of els) {
          const h = () => runAction(ev, el);
          el.addEventListener(name, h);
          cleanups.push(() => el.removeEventListener(name, h));
        }
        break;
      }
      case "PAGE_SCROLL":
      case "MOUSE_MOVE":
      case "SCROLLING_IN_VIEW":
        continuous(ev, isPage ? [null] : els);
        break;
    }
  }
  document.documentElement.classList.remove("wf-ix-pending");
}

export function destroyInteractions() {
  alive = false;
  cleanups.forEach((f) => f());
  cleanups = [];
  timers.forEach((t) => clearTimeout(t));
  timers = [];
  tweens = [];
  continuousTick = [];
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
  // put back the original inline styles (the navbar and footer stay mounted between pages)
  touched.forEach((style, el) => {
    if (el.isConnected) {
      if (style) el.setAttribute("style", style);
      else el.removeAttribute("style");
    }
    states.delete(el);
  });
  touched.clear();
}
