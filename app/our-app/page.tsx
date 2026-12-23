import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "New Page",
  description: "Lexri",
  openGraph: {
    title: "New Page",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Page",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function OurAppPage() {
  return (
    <>
      <div className="section padding-top-96">
        <div className="container">
          <div className="about-hero-wrapper">
            <div className="about-hero-section">
              <div className="about-hero-container">
                <div className="perspective">
                  <div
                    style={{
                      opacity: "0",
                      transform:
                        "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(null) rotateY(70deg) rotateZ(0) skew(0, 0)",
                      transformStyle: "preserve-3d",
                    }}
                    className="animate-on-load-01"
                  >
                    <div className="hero-text-02">One app for all your needs</div>
                  </div>
                </div>
                <div className="perspective">
                  <div className="animate-on-load-02 padding-6px">
                    <div className="about-paragraph">
                      Your all-in-one AI solution, making AI's powerful technology incredibly easy for anyone to use.
                      Experience the simplicity of our app and see how effortlessly AI can fit into your life.
                    </div>
                  </div>
                </div>
              </div>
              <div className="about-illustation-image-holder">
                <img
                  src={asset("/images/66bcc9365b9cc829ad8984d4_Cream-Simple-Get-App-Instagram-Story.svg")}
                  loading="lazy"
                  width="Auto"
                  height="Auto"
                  alt=""
                  style={{
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                    opacity: "0",
                  }}
                  className="about-illustation-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="Brand" className="section">
        <div className="container nav-container">
          <div className="brand-strategy-grid-holder">
            <div className="w-layout-grid brand-strategy-grid">
              <div className="left-title-container">
                <div className="sub-heading">
                  Lexri Features
                  <br />
                </div>
                <div className="left-title-wrapper">
                  <div className="_52-heading">Learn more</div>
                </div>
              </div>
              <div className="brand-strategy-text-holder">
                <div className="brand-strategy-small-title">
                  Our mobile app delivers personalized, AI-driven solutions to enhance your daily life, offering
                  tailored guidance, ease of use, and comprehensive support across various common use cases.
                </div>
                <div className="list-holder">
                  <ul role="list" className="no-padding-list">
                    <li className="services-list-item">
                      <div className="list-item">
                        Get AI-powered, personalized advice for better decisions.
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        Simple, user-friendly interface; no AI knowledge required.
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        Comprehensive AI assistants and tools cover finance, wellness, education, and more.
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        Auto-generated prompts for a continued chat experience.
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        AI can assist you with everything, without the need for prompting.
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        Frequent updates with new AI tools and features.
                        <br />
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section body-white">
        <div className="blog-holder">
          <div className="container">
            <div className="title-holder white">
              <div className="fade-in-move-on-scroll">
                <div className="sub-heading">Categories</div>
              </div>
              <div className="fade-in-move-on-scroll">
                <div className="timeliness-title-holder pb-0px">
                  <div className="_52-heading">Simplify Your Life with One App</div>
                </div>
              </div>
            </div>
            <div className="job-position-holder mt-0">
              <Link href="/blog-categories/create" className="job-position-container w-inline-block">
                <div className="job-title">Create</div>
                <div className="job-description">
                  Explore fun and engaging activities.
                  <br />
                </div>
                <div className="arrow-holder">
                  <div className="job-arrow">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image black"
                    />
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image gold"
                    />
                  </div>
                </div>
              </Link>
              <Link href="/blog-categories/lifestyle" className="job-position-container w-inline-block">
                <div className="job-title">Lifestyle</div>
                <div className="job-description">
                  Enhance your daily life effortlessly.
                  <br />
                </div>
                <div className="arrow-holder">
                  <div className="job-arrow">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image black"
                    />
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image gold"
                    />
                  </div>
                </div>
              </Link>
              <Link href="/blog-categories/education" className="job-position-container w-inline-block">
                <div className="job-title">Education</div>
                <div className="job-description">
                  Simplify learning with our curated tools.
                  <br />
                  {" "}
                </div>
                <div className="arrow-holder">
                  <div className="job-arrow">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image black"
                    />
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image gold"
                    />
                  </div>
                </div>
              </Link>
              <Link href="/blog-categories/wellness" className="job-position-container w-inline-block">
                <div className="job-title">Wellness</div>
                <div className="job-description">
                  Focus on your well-being with ease.
                  <br />
                </div>
                <div className="arrow-holder">
                  <div className="job-arrow">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image black"
                    />
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image gold"
                    />
                  </div>
                </div>
              </Link>
              <Link href="/blog-categories/growth" className="job-position-container w-inline-block">
                <div className="job-title">Growth</div>
                <div className="job-description">
                  Get tailored advice for every decision
                  <br />
                </div>
                <div className="arrow-holder">
                  <div className="job-arrow">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image black"
                    />
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image gold"
                    />
                  </div>
                </div>
              </Link>
              <Link href="/blog-categories/guidance" className="job-position-container w-inline-block">
                <div className="job-title">Guidance</div>
                <div className="job-description">
                  Get tailored advice for every decision
                  <br />
                </div>
                <div className="arrow-holder">
                  <div className="job-arrow">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image black"
                    />
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                      loading="lazy"
                      alt=""
                      className="service-arrow-image gold"
                    />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container">
          <div className="title-holder">
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading">Tool Builder</div>
            </div>
            <div className="fade-in-move-on-scroll">
              <div className="services-title-holder">
                <div className="_52-heading">Get an AI assistant for anything and everything with Tool Builder</div>
              </div>
            </div>
          </div>
          <div className="about-hero-wrapper">
            <div className="about-hero-section">
              <div className="about-hero-container">
                <div className="perspective">
                  <div className="animate-on-load-02 padding-6px">
                    <div className="about-paragraph">
                      Lexri AI Tool Builder empowers you to create highly personalized AI solutions by answering only a
                      few simple questions. This feature allows you to gain specific AI guidance that is perfectly
                      aligned with your needs, without the need for any prompting! Tool Builder helps you with all your
                      specific needs, making it easier to get the exact AI guidance quickly and easily.
                    </div>
                  </div>
                </div>
              </div>
              <div className="about-illustation-image-holder">
                <img
                  src={asset("/images/669d7471fd6d8875cd86aa91_image-17-.png")}
                  loading="lazy"
                  style={{
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                    opacity: "0",
                  }}
                  sizes="(max-width: 479px) 94vw, (max-width: 767px) 67vw, (max-width: 991px) 38vw, (max-width: 1439px) 31vw, (max-width: 1919px) 400px, 404.6875px"
                  alt=""
                  srcSet={asset("/images/669d7471fd6d8875cd86aa91_image-17-p-500.png 500w, /images/669d7471fd6d8875cd86aa91_image-17-.png 658w")}
                  className="about-illustation-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
