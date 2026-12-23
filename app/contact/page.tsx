import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import WebflowForm from "@/components/webflow/WebflowForm";

export const metadata: Metadata = {
  title: "Lexri",
  description: "Lexri",
  openGraph: {
    title: "Lexri",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexri",
    description: "Lexri",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function ContactPage() {
  return (
    <>
      <div className="section">
        <div className="light-grey">
          <div className="container">
            <div className="contact-title-holder">
              <div className="perspective">
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="animate-on-load-01"
                >
                  <div className="sub-heading">Request Tool</div>
                </div>
              </div>
              <div className="perspective">
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="animate-on-load-02"
                >
                  <div className="hero-text-03">Tell us what tool you would like us to add</div>
                </div>
              </div>
            </div>
            <WebflowForm className="contact-form-block w-form">
              <form
                id="email-form"
                name="email-form"
                data-name="Email Form"
                method="get"
                className="form"
                data-wf-page-id="65cf6e70c63fab03259abaad"
                data-wf-element-id="ff46215b-027a-542e-5980-60084d573f9b"
              >
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="text-field-holder _01"
                >
                  <label htmlFor="name" className="contact-field-label">
                    Hi, my name is
                  </label>
                  <input
                    className="contact-text-field w-input"
                    maxLength={256}
                    name="name"
                    data-name="Name"
                    placeholder="your name and surname"
                    type="text"
                    id="name"
                    required
                  />
                  <label htmlFor="name-2" className="contact-field-label">
                    {"and I  would like Lexri to add a new AI tool. "}
                  </label>
                </div>
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="text-field-holder _02"
                >
                  <label htmlFor="Question" className="contact-field-label">
                    The tool should be able to help me with
                  </label>
                  <input
                    className="contact-text-field w-input"
                    maxLength={256}
                    name="Question"
                    data-name="Question"
                    placeholder="brief description of the idea"
                    type="text"
                    id="Question"
                    required
                  />
                </div>
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="text-field-holder _03"
                >
                  <label htmlFor="Email" className="contact-field-label">
                    and if you need to reach me for more details, here is my email address
                  </label>
                </div>
                <input
                  className="contact-text-field w-input"
                  maxLength={256}
                  name="Email"
                  data-name="Email"
                  placeholder="enter email address"
                  type="email"
                  id="Email"
                  required
                />
                <div
                  style={{
                    opacity: "0",
                    transform: "translate3d(0, 30px, 0) scale3d(1, 1, 1) rotateX(0) rotateY(0) rotateZ(0) skew(0, 0)",
                  }}
                  className="contact-button-holder"
                >
                  <input
                    type="submit"
                    data-wait="Please wait..."
                    className="button black w-button"
                    value="Request Tool"
                  />
                </div>
              </form>
              <div className="success-message w-form-done">
                <div>
                  Wow, Thanks.
                  <br />
                  Nice Job *Insert claping emoji here*
                  <br />
                  <span className="sub-heading grey-text">(Got your email no need to worry)</span>
                </div>
              </div>
              <div className="error-message w-form-fail">
                <div>Oops! Something went wrong while submitting the form.</div>
              </div>
            </WebflowForm>
          </div>
          <img
            src={asset("/images/65a0f6d1cf8275464b43b570_Contact-Person.svg")}
            loading="lazy"
            alt=""
            className="contact-person"
          />
        </div>
      </div>
      <div className="section">
        <div className="container">
          <div className="title-holder">
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading">F.A.Q</div>
            </div>
            <div className="fade-in-move-on-scroll">
              <div className="_52-heading">What people ask us most often</div>
            </div>
          </div>
          <div className="services-grid-holder">
            <div className="w-layout-grid questions-grid">
              <div id="w-node-_7c51ccf0-6930-991a-4477-1b4f5dcf0471-259abaad" className="question-holder">
                <div className="services-container">
                  <div className="services-title">How do I request a specific AI tool?</div>
                  <p className="services-paragraph">
                    You can request a specific AI tool by simply filling out the form on our website or through our
                    mobile app. This process is quick and straightforward, allowing you to access the AI tool you need
                    in no time.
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
              <div id="w-node-_7c51ccf0-6930-991a-4477-1b4f5dcf047b-259abaad" className="question-holder">
                <div className="services-container">
                  <div className="services-title">Can I customize the AI tools to fit my needs?</div>
                  <p className="services-paragraph">
                    Yes, absolutely! When you start using an AI tool, you'll be asked a few initial questions. This
                    allows you to specify exactly what you need, ensuring that the AI provides the most relevant and
                    personalized results.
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
              <div id="w-node-_7c51ccf0-6930-991a-4477-1b4f5dcf0485-259abaad" className="question-holder">
                <div className="services-container">
                  <div className="services-title">What happens if the AI tool doesn’t give me the result I want?</div>
                  <p className="services-paragraph">
                    If the AI tool doesn’t give you the desired result, you can continue the conversation through our
                    integrated chat feature. With just a short question, Lexri AI will create a prompt for you to
                    continue your experience on Chat GPT, helping you refine the outcome.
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
              <div id="w-node-_7c51ccf0-6930-991a-4477-1b4f5dcf048f-259abaad" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    How do I use the Tool Builder to create a custom tool?
                    <br />
                  </div>
                  <p className="services-paragraph">
                    Using the Tool Builder is simple. Just click on the Tool Builder option, answer a few questions, and
                    Lexri will generate the specific tool or answer you're looking for. It's a powerful way to create
                    custom AI solutions tailored to your needs.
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
              <div id="w-node-_7c51ccf0-6930-991a-4477-1b4f5dcf0499-259abaad" className="question-holder">
                <div className="services-container">
                  <div className="services-title">Is there a limit to how many AI tools I can use daily?</div>
                  <p className="services-paragraph">
                    No, there isn’t a daily limit on how many AI tools you can use. However, we do have a fair use
                    policy in place, as each usage incurs a cost for us. This policy ensures that everyone can benefit
                    from the AI tools without overuse affecting the service quality.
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
              <div id="w-node-_7c51ccf0-6930-991a-4477-1b4f5dcf04a3-259abaad" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    Can I share the results from AI tools directly with others?
                    <br />
                  </div>
                  <p className="services-paragraph">
                    Yes, you can easily share the results generated by the AI tools. With just a click, you can share
                    the output directly with your friends and family, making it convenient to collaborate and
                    communicate your insights.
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
