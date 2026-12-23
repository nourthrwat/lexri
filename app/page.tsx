import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";
import WebflowForm from "@/components/webflow/WebflowForm";
import WebflowSlider from "@/components/webflow/WebflowSlider";

export const metadata: Metadata = {
  title: "Lexri - Home",
  description: "Lexri",
  openGraph: {
    title: "Lexri - Home",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexri - Home",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function IndexPage() {
  return (
    <>
      <div className="section-3">
        <div className="home-hero-section">
          <div className="home-hero-container">
            <div className="perspective">
              <div
                style={{
                  opacity: "0",
                  transform:
                    "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(null) rotateY(-70deg) rotateZ(0) skew(0, 0)",
                  transformStyle: "preserve-3d",
                }}
                className="animate-on-load-02"
              >
                <div className="hero-text-4">AI for</div>
              </div>
            </div>
            <div className="perspective">
              <div
                style={{
                  opacity: "0",
                  transform:
                    "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(null) rotateY(-70deg) rotateZ(0) skew(0, 0)",
                  transformStyle: "preserve-3d",
                }}
                className="animate-on-load-02"
              >
                <div className="hero-text-4">Everyone</div>
              </div>
            </div>
            <img
              src={asset("/images/65a0f6d1cf8275464b43b575_Hero-Person.svg")}
              loading="lazy"
              style={{
                transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                opacity: "0",
              }}
              alt=""
              className="hero-illustation"
            />
          </div>
          <div className="hero-tags-holder">
            <div className="hero-tags-wrapper">
              <div className="hero-tags-container">
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="hero-tags _01"
                >
                  <div className="hero-tag-text">Our App</div>
                </div>
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="hero-tags _02"
                >
                  <div className="hero-tag-text">AI Tools</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container" />
      </div>
      <div className="black-section">
        <div className="container">
          <div className="title-holder white">
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading space-mini">AI Solutions in Your Daily Life</div>
            </div>
            <div className="fade-in-move-on-scroll">
              <div className="services-title-holder-wider">
                <div className="_52-heading">Lexri AI is your AI-Powered Partner for your essential everyday needs</div>
              </div>
            </div>
          </div>
          <div className="services-grid-holder">
            <div className="w-layout-grid services-grid">
              <div id="w-node-_21e7731c-4bc1-6ef6-4041-677291902d68-259abaa7" className="services height530">
                <div className="services-container">
                  <div className="services-icon-holder">
                    <img
                      src={asset("/images/65cb7abb5e953c1e0c84c7ac_chat-gpt-2-2-.svg")}
                      loading="lazy"
                      alt=""
                      className="services-icon"
                    />
                  </div>
                  <div className="services-title">Our App</div>
                  <p className="services-paragraph">
                    Our mobile app makes AI-driven creativity easy, offering tools you can use instantly by answering a
                    few quick questions. Access powerful intelligence effortlessly.
                    <br />
                    <br />
                    Our tool search helps you quickly find what you need. If a tool isn’t available, the app guides you
                    to our tool builder, where you can create custom solutions in just a few steps.
                    <br />
                    <br />
                    Lexri auto-generates optimal prompts to fully leverage ChatGPT and other AI models, simplifying AI
                    use for everyone. Lexri AI enhances your daily life with effortless, intelligent, and personalized
                    assistance for any situation.
                  </p>
                  <div className="services-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div id="w-node-_3920074c-e385-2449-b888-eda14c5c8570-259abaa7" className="services height530">
                <div className="services-container">
                  <div className="services-icon-holder">
                    <img
                      src={asset("/images/65cb79f6fced58be2e75ec5f_section-icon.png")}
                      loading="lazy"
                      alt=""
                      className="services-icon"
                    />
                  </div>
                  <div className="services-title">AI Tools</div>
                  <p className="services-paragraph">
                    Lexri AI offers over 25 specialized AI agents designed for everyday use. Whether you need advice on
                    saving money, building healthier habits, or planning your next vacation, Lexri has you covered.
                    Learn more about the AI tools we have available for you below.
                    <br />
                    {"‍"}
                    <br />
                    Lexri continuously develops new tools to meet your evolving needs. With our tool search, find what
                    you're looking for quickly or use the tool builder to create your own customized solutions.
                    <br />
                    <br />
                    Experience quick, powerful responses that you can easily share. Lexri auto-creates the best prompts
                    for you to contunue your experience with Chat GPT or any other AI model.
                  </p>
                  <div className="services-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container-view-gpt">
          <div className="team-cta-holder">
            <Link href="/blog" className="team-cta-custom w-inline-block">
              <div className="team-cta-content">
                <div>Lexri AI Tools</div>
                <div className="heart-icon-holder">
                  <img
                    src={asset("/images/67347d48fd0be84e7e6bf19b_lexrilogo-1-1.png")}
                    loading="lazy"
                    alt=""
                    className="heart-icon"
                  />
                </div>
              </div>
              <div className="job-arrow">
                <img
                  src={asset("/images/65a0f6d1cf8275464b43b525_Arrow-White-Right.svg")}
                  loading="lazy"
                  alt=""
                  className="service-arrow-image black"
                />
              </div>
            </Link>
          </div>
        </div>
      </div>
      <div className="section body-white">
        <div className="body-white" />
      </div>
      <div id="Brand" className="section">
        <div className="container-top-no-spacing">
          <div className="brand-strategy-grid-holder-no-spacing">
            <div className="w-layout-grid brand-strategy-grid">
              <div className="left-title-container-no-padding">
                <div className="sub-heading">AI Empowerment</div>
                <div className="left-title-wrapper">
                  <div className="sub-heading-blank">.</div>
                  <div className="_52-heading">Intelligence Simplified</div>
                </div>
              </div>
              <div className="brand-strategy-text-holder">
                <div className="brand-strategy-small-title">
                  Lexri unlocks AI-powered convenience: Our AI tools make everyday tasks effortless, offering you
                  personalized, guided intelligence for optimal decision-making and efficiency.
                  <br />
                  <br />
                </div>
                <div className="list-holder">
                  <ul role="list" className="no-padding-list">
                    <li className="services-list-item">
                      <div className="list-item">
                        Revolutionizing Everyday Task Handling
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">Ability to Command Intelligence</div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        Allowing Delegation; Letting AI bring you relevant personalized knowledge
                        <br />
                      </div>
                    </li>
                    <li className="services-list-item">
                      <div className="list-item">
                        {"Unparalleled Guidance & Convenience"}
                        <br />
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="brand-strategy-button-holder">
                  <Link href="/blog" className="button black w-button">
                    Download App
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="grey-section">
          <div className="container">
            <div className="left-title-container">
              <div className="div-block">
                <div>
                  <div className="sub-heading">App Reviews</div>
                  <div className="left-title-wrapper">
                    <div className="sub-heading-blank">.</div>
                    <div className="_52-heading">Already adopted by many users</div>
                  </div>
                  <div className="stars-wrapper">
                    <div className="stars-holder">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b527_Stars-Image.svg")}
                        loading="lazy"
                        alt=""
                        className="stars-image"
                      />
                    </div>
                    <div className="stars-text">Based on +300 reviews</div>
                  </div>
                </div>
                <img
                  src={asset("/images/65a0f6d1cf8275464b43b573_Testimonial.svg")}
                  loading="lazy"
                  alt=""
                  className="review-person"
                />
              </div>
            </div>
            <div className="review-slider-holder hide">
              <WebflowSlider
                data-delay="4000"
                data-animation="slide"
                className="slider w-slider"
                data-autoplay="false"
                data-easing="ease-out-expo"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit="0"
                data-nav-spacing="3"
                data-duration="2000"
                data-infinite="true"
              >
                <div className="mask w-slider-mask">
                  <div className="slide w-slide">
                    <div className="slider-content-holder">
                      <div className="slider-content-wrapper">
                        <div className="slider-logo-holder">
                          <img
                            src={asset("/images/66bb6a39386c5928685d4ea3_gift-guide.svg")}
                            loading="lazy"
                            alt=""
                            className="slider-logo"
                          />
                        </div>
                        <div className="slider-paragraph-holder">
                          Delight in effortless gifting with the Gift Suggestor tool - your go-to AI tool for
                          thoughtful, personalized presents. From birthdays to anniversaries, our AI-powered
                          recommendations ensure you find the perfect gift every time. Get suggestions for every special
                          occasion and select from budget-friendly options to make celebrations memorable. Try our Gift
                          Suggestor and transform every occasion into joyful, unforgettable experiences!
                        </div>
                      </div>
                      <div className="slider-image-holder">
                        <img
                          src={asset("/images/65b79c759e7b44b93d10e314_Green-Gradient-Application-Showcase-Presentation-1-.webp")}
                          loading="lazy"
                          sizes="100vw"
                          srcSet={asset("/images/65b79c759e7b44b93d10e314_Green-Gradient-Application-Showcase-Presentation-1-p-500.webp 500w, /images/65b79c759e7b44b93d10e314_Green-Gradient-Application-Showcase-Presentation-1-p-800.webp 800w, /images/65b79c759e7b44b93d10e314_Green-Gradient-Application-Showcase-Presentation-1-p-1080.webp 1080w, /images/65b79c759e7b44b93d10e314_Green-Gradient-Application-Showcase-Presentation-1-p-1600.webp 1600w, /images/65b79c759e7b44b93d10e314_Green-Gradient-Application-Showcase-Presentation-1-.webp 1920w")}
                          alt=""
                          className="slider-image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="slide w-slide">
                    <div className="slider-content-holder">
                      <div className="slider-content-wrapper">
                        <div className="slider-logo-holder">
                          <img
                            src={asset("/images/66bb6a77586114ddc320d1dc_habit.svg")}
                            loading="lazy"
                            alt=""
                            className="slider-logo"
                          />
                        </div>
                        <div className="slider-paragraph-holder">
                          Start building positive lasting habits with the Habit Builder tool. Our tool provides you with
                          the most effective strategies to achieve success. Gain personalized advice to support your
                          personal growth; our tool is intuitive and user-friendly. Start by selecting which habit you
                          want to build, and provide us with a few details to get started.
                        </div>
                      </div>
                      <div className="slider-image-holder">
                        <img
                          src={asset("/images/65b78f2c8a6fcaf3a6cac595_3.webp")}
                          loading="lazy"
                          sizes="100vw"
                          srcSet={asset("/images/65b78f2c8a6fcaf3a6cac595_3-p-500.webp 500w, /images/65b78f2c8a6fcaf3a6cac595_3-p-800.webp 800w, /images/65b78f2c8a6fcaf3a6cac595_3-p-1080.webp 1080w, /images/65b78f2c8a6fcaf3a6cac595_3-p-1600.webp 1600w, /images/65b78f2c8a6fcaf3a6cac595_3.webp 1920w")}
                          alt=""
                          className="slider-image"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="slide w-slide">
                    <div className="slider-content-holder">
                      <div className="slider-content-wrapper">
                        <div className="slider-logo-holder">
                          <img
                            src={asset("/images/66bb6a8bde20ae06a4229c40_product-advice.svg")}
                            loading="lazy"
                            alt=""
                            className="slider-logo"
                          />
                        </div>
                        <div className="slider-paragraph-holder">
                          Product advice is your personal AI-powered shopping assistant, providing tailored product
                          recommendations and helping you easily understand the features and suitability of each item.
                          Effortlessly customize searches and explore practical uses for every product you desire. With
                          an intuitive interface, our product advice tool makes stress-free shopping a reality. Enjoy
                          smart, AI-driven shopping by selecting the Product Advice tool in the Lexri AI mobile app.
                        </div>
                      </div>
                      <div className="slider-image-holder">
                        <img
                          src={asset("/images/65b78f4e620362ec525ebeb4_2.webp")}
                          loading="lazy"
                          sizes="100vw"
                          srcSet={asset("/images/65b78f4e620362ec525ebeb4_2-p-500.webp 500w, /images/65b78f4e620362ec525ebeb4_2-p-800.webp 800w, /images/65b78f4e620362ec525ebeb4_2-p-1080.webp 1080w, /images/65b78f4e620362ec525ebeb4_2-p-1600.webp 1600w, /images/65b78f4e620362ec525ebeb4_2.webp 1920w")}
                          alt=""
                          className="slider-image"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="left-arrow w-slider-arrow-left">
                  <div className="arrow-wrapper">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b528_Black-Arrow-Slider.svg")}
                      loading="lazy"
                      alt=""
                      className="arrow-image rotated"
                    />
                  </div>
                </div>
                <div className="right-arrow w-slider-arrow-right">
                  <div className="arrow-wrapper">
                    <img
                      src={asset("/images/65a0f6d1cf8275464b43b528_Black-Arrow-Slider.svg")}
                      loading="lazy"
                      alt=""
                      className="arrow-image"
                    />
                  </div>
                </div>
                <div className="hide w-slider-nav w-round w-num" />
              </WebflowSlider>
            </div>
          </div>
        </div>
      </div>
      <div className="section body-white padding-top-48">
        <div className="body-white">
          <div className="container">
            <div className="title-holder black">
              <div className="fade-in-move-on-scroll">
                <div className="_52-heading">Subscribe for the latest AI tools</div>
              </div>
              <div className="fade-in-move-on-scroll">
                <div className="padding-6 sub-heading">
                  Lexri AI continuously launches innovative tools designed to empower your daily life.
                  <br />
                </div>
              </div>
              <div className="fade-in-move-on-scroll">
                <div className="timeliness-title-holder">
                  <WebflowForm className="padding-6 w-form">
                    <form
                      id="email-form"
                      name="email-form"
                      data-name="Email Form"
                      method="get"
                      className="subscribe-form"
                      data-wf-page-id="65cf6e70c63fab03259abaa7"
                      data-wf-element-id="65305ea3-54aa-f741-f5f0-a8d72fb9dc10"
                    >
                      <input
                        className="subscribe-email w-input"
                        maxLength={256}
                        name="email"
                        data-name="Email"
                        placeholder="Email"
                        type="email"
                        id="email"
                        required
                      />
                      <input
                        type="submit"
                        data-wait="Please wait..."
                        className="button black w-button"
                        value="Subscribe"
                      />
                    </form>
                    <div className="success-message w-form-done">
                      <div>Thank you! Your submission has been received!</div>
                    </div>
                    <div className="error-message w-form-fail">
                      <div>Oops! Something went wrong while submitting the form.</div>
                    </div>
                  </WebflowForm>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section">
        <div className="container">
          <div className="title-holder">
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading">Common Questions</div>
            </div>
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading-blank">.</div>
              <div className="_52-heading">Learn more about Lexri AI</div>
            </div>
          </div>
          <div className="services-grid-holder">
            <div className="w-layout-grid questions-grid">
              <div
                id="w-node-cf2973de-9edc-837c-9341-f8a2ec12c488-259abaa7"
                data-w-id="cf2973de-9edc-837c-9341-f8a2ec12c488"
                className="question-holder"
              >
                <div className="services-container">
                  <div className="services-title">What are the app’s key features?</div>
                  <div className="faq-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                  <p className="services-paragraph">
                    Lexri offers 25 AI tools, with more being added regularly. One of the standout features is the Tool
                    Builder, which allows you to access AI for any type of question or support by asking a few simple
                    questions and auto-creating instructions to deliver the desired output. Additionally, you can use
                    voice input to add your information, making the experience even more seamless.
                    <br />
                  </p>
                </div>
              </div>
              <div id="w-node-_2074d206-195f-8eb0-1b4b-24091e2e1853-259abaa7" className="question-holder">
                <div className="services-container">
                  <div className="services-title">Is prior AI knowledge required?</div>
                  <div className="faq-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                  <p className="services-paragraph">
                    No prior AI knowledge is required to use Lexri. The app is designed to be accessible to everyone,
                    regardless of age or experience level. Even those who aren't tech-savvy will find Lexri extremely
                    easy to use.
                  </p>
                </div>
              </div>
              <div id="w-node-a4dc9d2f-0ac2-9ad8-a010-85fcc681120b-259abaa7" className="question-holder">
                <div className="services-container">
                  <div className="services-title">What kind of support is available if I need help using Lexri?</div>
                  <div className="faq-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                  <p className="services-paragraph">
                    Lexri provides excellent customer support, including a dedicated team that can share tutorials and
                    help you get accustomed to the app. However, the app is already designed to be very user-friendly,
                    so you’ll likely find it easy to use right from the start.
                  </p>
                </div>
              </div>
              <div id="w-node-_8b8ea9d5-e345-b2f7-64c5-02f62c52af16-259abaa7" className="question-holder">
                <div className="services-container">
                  <div className="services-title">Are there additional costs for using certain AI tools?</div>
                  <div className="faq-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                  <p className="services-paragraph">
                    No, all AI tools in Lexri are included in your purchase. For users with extremely high usage, Lexri
                    may send notifications to manage usage, but the app strives to accommodate all users as much as
                    possible.
                  </p>
                </div>
              </div>
              <div id="w-node-_78854d4a-9126-b80f-c177-a70fac40025a-259abaa7" className="question-holder">
                <div className="services-container">
                  <div className="services-title">How often is the app updated?</div>
                  <div className="faq-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                  <p className="services-paragraph">
                    Lexri is updated every 1-2 weeks, consistently adding new tools and features. You'll receive
                    notifications of these updates, ensuring you always have access to the latest enhancements.
                  </p>
                </div>
              </div>
              <div id="w-node-_5d2f07af-e5c5-ce40-a136-3c6018afc6ed-259abaa7" className="question-holder">
                <div className="services-container">
                  <div className="services-title">Gain AI superpowers with the Lexri AI mobile app</div>
                  <p className="services-paragraph">
                    Yes, Lexri offers a free trial so you can experience the effectiveness of the app firsthand before
                    committing to a purchase.
                    <br />
                  </p>
                  <div className="faq-arrow-holder">
                    <div className="services-arrow-wrapper">
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b523_Black-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image black"
                      />
                      <img
                        src={asset("/images/65a0f6d1cf8275464b43b522_Gold-Arrow.svg")}
                        loading="lazy"
                        alt=""
                        className="service-arrow-image gold"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
