import { asset } from "@/lib/asset";
import CurrentLink from "@/components/webflow/CurrentLink";

/** Site footer (same on every page). */
export default function Footer() {
  return (
    <div className="footer">
      <div className="container">
        <div className="fade-in-move-on-scroll">
          <div className="footer-header">
            <div className="footer-heading-text">Gain AI superpowers with the Lexri AI mobile app</div>
          </div>
        </div>
        <div className="fade-in-move-on-scroll">
          <div className="footer-content">
            <div className="footer-grid-content">
              <div className="fade-in-move-on-scroll">
                <CurrentLink href="/" className="footer-link w-inline-block">
                  <div>Home</div>
                  <div className="link-block-underline" />
                </CurrentLink>
              </div>
              <div className="fade-in-move-on-scroll">
                <CurrentLink href="/blog" className="footer-link w-inline-block">
                  <div>AI Tools</div>
                  <div className="link-block-underline" />
                </CurrentLink>
              </div>
              <div className="fade-in-move-on-scroll">
                <CurrentLink href="/our-app" className="footer-link w-inline-block">
                  <div>Our App</div>
                  <div className="link-block-underline" />
                </CurrentLink>
              </div>
              <div className="fade-in-move-on-scroll">
                <CurrentLink href="/contact" className="footer-link w-inline-block">
                  <div>Request Tool</div>
                  <div className="link-block-underline" />
                </CurrentLink>
              </div>
            </div>
            <div className="footer-grid-content">
              <div className="fade-in-move-on-scroll">
                <div className="footer-logo-holder">
                  <CurrentLink href="/" className="footer-logo-wrapper w-inline-block">
                    <img
                      src={asset("/images/67347d48fd0be84e7e6bf19b_lexrilogo-1-1.png")}
                      loading="lazy"
                      alt=""
                      className="footer-logo"
                    />
                  </CurrentLink>
                  <CurrentLink href="/blog" className="contact-us-button w-inline-block">
                    <div>View AI Tools</div>
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b56d_Red-Arrow-Up.svg")}
                      loading="lazy"
                      alt=""
                      className="contact-arrow hide"
                    />
                    <div className="icon-embed-xxsmall w-embed">
                      <svg
                        aria-hidden="true"
                        role="img"
                        className="iconify iconify--ic"
                        width="100%"
                        height="100%"
                        preserveAspectRatio="xMidYMid meet"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                      >
                        <path fill="currentColor" d="M6 6v2h8.59L5 17.59L6.41 19L16 9.41V18h2V6z" />
                      </svg>
                    </div>
                  </CurrentLink>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div data-w-id="eb050d0c-cd20-6fbc-5d31-0eaf0a144c87" className="made-by-section">
          <div className="copyright-text">Made with ♥ by Okbel Ltd</div>
          <div className="copyright-text">Lexri, 3rd Floor, 45 Albemarle Street, Mayfair, London W1S 4JL</div>
        </div>
        <div data-w-id="aa686e41-aa52-6cba-d07e-9cb1ba324135" className="made-by-section is-center">
          <CurrentLink href="/terms-and-conditions" className="copyright-text">
            Terms and Conditions
            <br />
          </CurrentLink>
          <CurrentLink href="/privacy-policy" className="copyright-text">
            Privacy Policy
          </CurrentLink>
          <CurrentLink href="/how-to-delete-your-account" className="copyright-text">
            How to Delete Your Account
          </CurrentLink>
          <CurrentLink href="/support" className="copyright-text">
            Support
          </CurrentLink>
        </div>
      </div>
    </div>
  );
}
