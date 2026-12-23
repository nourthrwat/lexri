import { asset } from "@/lib/asset";
import type { Metadata } from "next";
import VideoAskEmbed from "@/components/VideoAskEmbed";

export const metadata: Metadata = {
  title: "Influencer Partnerships",
  description: "Influencer Partnerships",
  openGraph: {
    title: "Influencer Partnerships",
    description: "Influencer Partnerships",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Influencer Partnerships",
    description: "Influencer Partnerships",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function InfluencerPartnershipsPage() {
  return (
    <>
      <section className="section-2 black-bg-2">
        <div className="w-layout-blockcontainer container-2 w-container">
          <div className="title">Influencer Partnerships</div>
          <h1 className="bold-collab">Earn While Giving Value</h1>
          <div className="split space-top-medium">
            <img
              src={asset("/images/664f49b1c8833a070f263dc3_hero_image_short.svg")}
              loading="lazy"
              id="w-node-_37c32f37-fb88-b01d-efb9-3ff7bda77cac-9d10f707"
              alt=""
              className="hero-1-image space-top-half"
            />
            <div id="w-node-_37c32f37-fb88-b01d-efb9-3ff7bda77cad-9d10f707">
              <div>
                <div className="features-split space-top">
                  <div
                    id="w-node-_78e9d99b-c812-542a-6b7d-286f772bc093-9d10f707"
                    className="feature-with-icon limit-tiny"
                  >
                    <img
                      src={asset("/images/664f42f8edcfe61497e2b935_white-icon-3.svg")}
                      loading="lazy"
                      alt=""
                      className="icon"
                    />
                    <div>
                      <h6 className="heading">Recurring Monthly Payment</h6>
                      <div className="heading-comment">Providing monthly reoccuring income</div>
                    </div>
                  </div>
                  <div
                    id="w-node-_78e9d99b-c812-542a-6b7d-286f772bc09a-9d10f707"
                    className="feature-with-icon limit-tiny"
                  >
                    <img
                      src={asset("/images/664f42f7edcfe61497e2b923_white-icon-1.svg")}
                      loading="lazy"
                      alt=""
                      className="icon"
                    />
                    <div>
                      <h6 className="heading">Multiple Earning Opportunities</h6>
                      <div className="heading-comment">
                        Providing multiple AI products for increased monetisation opporunity
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-top-half">
                  <a href="#parnership-details" className="w-inline-block">
                    <div className="button">
                      <div>Watch Video</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="parnership-details" className="section-2 no-padd-bottom">
        <div className="w-layout-blockcontainer container-2 w-container">
          <div className="limit-large">
            <div className="sub-heading">Partnership Details</div>
            <h2>
              Provide value while earning
              <br />
            </h2>
          </div>
          <div className="video-with-title-side space-top-qt">
            <div
              id="w-node-e758be2c-61bb-5f92-30b2-42a94ab3f2fd-9d10f707"
              className="code-embed w-embed w-iframe w-script"
            >
              <VideoAskEmbed src="https://www.videoask.com/fkoq6m6pd?fullscreen" />
            </div>
          </div>
        </div>
      </section>
      <section className="section-2">
        <div className="w-layout-blockcontainer container-2 w-container">
          <div className="limit-large">
            <div className="sub-heading">Average Earnings</div>
            <h2>Earning Opportunity</h2>
          </div>
          <div className="hero-foot-metrics less-top-space-copy">
            <div id="w-node-_37c32f37-fb88-b01d-efb9-3ff7bda77d15-9d10f707">
              <h5 className="statistic-number-light">100K</h5>
              <div className="opacity-dark-text statistic-paragraph-2x">Follow</div>
            </div>
            <div id="w-node-_37c32f37-fb88-b01d-efb9-3ff7bda77d1a-9d10f707">
              <h5 className="statistic-number-light">3%</h5>
              <div className="opacity-dark-text statistic-paragraph-2x">Paid App Conversion</div>
            </div>
            <div id="w-node-_37c32f37-fb88-b01d-efb9-3ff7bda77d1f-9d10f707">
              <h5 className="statistic-number-light">130</h5>
              <div className="opacity-dark-text statistic-paragraph-2x">App Sales</div>
            </div>
            <div id="w-node-_37c32f37-fb88-b01d-efb9-3ff7bda77d24-9d10f707">
              <h5 className="statistic-number-light">{"$1500 "}</h5>
              <div className="opacity-dark-text statistic-paragraph-2x">Per Month Earnings</div>
            </div>
          </div>
        </div>
      </section>
      <section className="grey-section">
        <div className="w-layout-blockcontainer container-2 w-container" />
      </section>
      <div className="section">
        <div className="container">
          <div className="title-holder">
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading">{"Frequently Asked Questions "}</div>
            </div>
            <div className="fade-in-move-on-scroll">
              <div className="sub-heading-blank">.</div>
              <h2>What people ask us most often</h2>
            </div>
          </div>
          <div className="services-grid-holder">
            <div className="w-layout-grid questions-grid">
              <div id="w-node-b5a18ed7-fa39-af03-4625-a89c0d805dac-9d10f707" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    How is my commission calculated and when will I receive my payments?
                  </div>
                  <p className="services-paragraph">
                    You will receive a 20% commission for each sale from the users you bring on board. This commission
                    is calculated within 15 working days after the payment is received from the user and is then
                    collected automatically. The total commission is visible in your Club Influencer account and paid
                    out at the end of each month. For the first campaign, there’s an option to receive a prepayment just
                    3-7 days after your post, upon request.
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
              <div id="w-node-b5a18ed7-fa39-af03-4625-a89c0d805db6-9d10f707" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    Do I need to create the content for the campaigns, or is it provided?
                  </div>
                  <p className="services-paragraph">
                    You don’t need to worry about creating content yourself. Club Influencer has a dedicated team that
                    creates content options for you. You simply need to choose the campaign that fits your style, and
                    they will finalize the content based on your feedback. For future posts, more custom-created content
                    will be provided to match your voice and audience.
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
              <div id="w-node-b5a18ed7-fa39-af03-4625-a89c0d805dc0-9d10f707" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    How do I track the sales and commissions from the users I bring in?
                  </div>
                  <p className="services-paragraph">
                    The sales and commissions generated from the users you bring in will be automatically tracked and
                    visible in your Club Influencer account. This allows you to monitor the effectiveness of your
                    campaigns and view total commission earnings.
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
              <div id="w-node-b5a18ed7-fa39-af03-4625-a89c0d805dca-9d10f707" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    What other products besides Lexri AI can I promote in the future?
                  </div>
                  <p className="services-paragraph">
                    While Lexri AI is the first product for collaboration, there are other mobile apps that you can
                    promote in the future. The company is happy to pursue further collaborations with different
                    products, expanding your opportunities.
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
              <div id="w-node-b5a18ed7-fa39-af03-4625-a89c0d805dd4-9d10f707" className="question-holder">
                <div className="services-container">
                  <div className="services-title">
                    Is there a limit to the number of posts or campaigns I can run to generate commissions?
                  </div>
                  <p className="services-paragraph">
                    There is no limit on the number of posts or campaigns you can run, but we advise a maximum of one
                    post a week. Some influencers prefer to post monthly. The quality of the posts is more important in
                    adding more paid users to the commission list and increasing influencers' monthly earnings. Regular
                    posts create a continuous revenue stream for every new campaign.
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
              <div id="w-node-b5a18ed7-fa39-af03-4625-a89c0d805dde-9d10f707" className="question-holder">
                <div className="services-container">
                  <div className="services-title">Can I request early payment after my first campaign?</div>
                  <p className="services-paragraph">
                    Yes, you can request early payment after your first campaign. The company offers a prepayment option
                    where you can receive your earnings just 3-7 days after you post. Subsequent payments will follow
                    the regular monthly schedule for all influencers, simplifying payment processing.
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
