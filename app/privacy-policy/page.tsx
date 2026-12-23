import { BASE, asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lexri | Privacy Policy",
  description:
    "Okbel Limited is the controller of your personal data for Lexri AI. Contact: Okbel Limited 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom",
  openGraph: {
    title: "Lexri | Privacy Policy",
    description:
      "Okbel Limited is the controller of your personal data for Lexri AI. Contact: Okbel Limited 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexri | Privacy Policy",
    description:
      "Okbel Limited is the controller of your personal data for Lexri AI. Contact: Okbel Limited 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="w-layout-grid page-layout">
        <nav className="menu-2">
          <div className="menu-wrapper-2">
            <a href="#Who-we-are" className="menu-link">
              Who we are
            </a>
            <a href="#What-we-collect" className="menu-link">
              What we collect
            </a>
            <a href="#How-we-use-your-data" className="menu-link">
              How we use your data
            </a>
            <a href="#Sharing" className="menu-link">
              Sharing
            </a>
            <a href="#International-transfers" className="menu-link">
              International transfers
            </a>
            <a href="#Retention" className="menu-link">
              Retention
            </a>
            <a href="#Your-rights" className="menu-link">
              Your rights
            </a>
            <a href="#Children" className="menu-link">
              Children
            </a>
            <a href="#Security" className="menu-link">
              Security
            </a>
            <a href="#Reporting-and-moderation" className="menu-link">
              Reporting and moderation
            </a>
            <a href="#Changes" className="menu-link">
              Changes
            </a>
          </div>
          <a href={`${BASE}/`} target="_blank" className="menu-button-2 w-inline-block">
            <div className="menu-button-content-wrapper">
              <img src={asset("/images/6662a7333a58cd17caa6b1d4_Globe.svg")} loading="lazy" alt="" className="icon-size-27" />
              <div className="medium-s grey-40">Visit Website</div>
            </div>
            <img src={asset("/images/6662a7333a58cd17caa6b1ee_Arrow-Up.svg")} loading="lazy" alt="" className="icon-size-27" />
          </a>
        </nav>
        <div className="page-layout-content">
          <div className="w-layout-blockcontainer container-6 w-container">
            <div className="banner-wrapper">
              <main className="banner">
                <div className="banner-heading white max-width-320">
                  {"PRIVACY POLICY"}
                  <br />
                </div>
              </main>
            </div>
            <div className="layout-wrapper">
              <div className="wrapper grow">
                <div className="wrapper content-footer">
                  <div className="content-wrapper">
                    <div id="Who-we-are" className="wrapper heading-paragraph">
                      <h2 className="h2">Who we are</h2>
                      <div className="regular-m">
                        Okbel Limited is the controller of your personal data for Lexri AI. We process personal data in
                        line with applicable data protection laws, including the UK GDPR, the Saudi Arabia Personal Data
                        Protection Law (PDPL), and the UAE Federal Decree-Law No. 45 of 2021 on the Protection of
                        Personal Data (PDPL).Okbel Limited is the controller of your personal data for Lexri AI.
                        <br />
                        <br />
                        <strong>Contact:</strong>
                        <br />
                        Okbel Limited
                        <br />
                        3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom
                        <br />
                        Email: support@okbel.com
                        <br />
                        {"Deletion page: "}
                        <Link href="/licenses/how-to-delete-your-account">
                          www.lexri.com/licenses/how-to-delete-your-account
                        </Link>
                      </div>
                    </div>
                    <div id="Paradigm-Shift" className="section-wrapper">
                      <div id="What-we-collect" className="wrapper heading-paragraph">
                        <h2 className="h2">What we collect</h2>
                        <div className="regular-m">We collect the following types of data:</div>
                        <ul role="list">
                          <li>
                            <div className="regular-m">Account data: Your name, email address, and login details.</div>
                          </li>
                          <li>
                            <div className="regular-m">
                              User content: Prompts, messages, saved tools, preferences, and outputs.
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">Support data: Messages and attachments sent to support.</div>
                          </li>
                          <li>
                            <div className="regular-m">
                              Subscription data: Purchase and subscription status information from Apple or Google.
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">
                              Device and usage data: IP address, device type, operating system, app version,
                              identifiers, crash data, feature usage, and session information. This includes the use of
                              session replay technology to collect interaction data, such as mouse movements, clicks,
                              scrolling, and navigation behavior. (Note: We implement data masking so that passwords and
                              sensitive personal information are never recorded).
                            </div>
                          </li>
                        </ul>
                        <div className="regular-m">
                          We do not receive your full payment card details from Apple or Google.
                        </div>
                      </div>
                    </div>
                    <div id="How-we-use-your-data" className="wrapper heading-paragraph">
                      <h2 className="h2">How we use your data</h2>
                      <div className="regular-m">
                        We use your personal data to provide and operate the Service, create and manage your account,
                        generate AI responses, provide support, process subscriptions, secure the Service and prevent
                        abuse, monitor performance and fix errors, improve the Service, and comply with legal
                        obligations.
                      </div>
                      <div className="regular-m">Our legal bases for processing are:</div>
                      <ul role="list">
                        <li>
                          <div className="regular-m">Contract — to deliver the Service you have agreed to use.</div>
                        </li>
                        <li>
                          <div className="regular-m">
                            Legitimate interests — to operate, improve, and secure the Service.
                          </div>
                        </li>
                        <li>
                          <div className="regular-m">Legal obligation — where required by law.</div>
                        </li>
                        <li>
                          <div className="regular-m">
                            Consent — where required, for example for marketing and for recording interaction data via
                            session replay.
                          </div>
                        </li>
                      </ul>
                    </div>
                    <div id="Sharing" className="wrapper heading-paragraph">
                      <h2 className="h2">Sharing</h2>
                      <div className="regular-m">
                        We share personal data only where needed to operate the Service, including with providers for AI
                        processing, hosting and database services, analytics, customer support, crash reporting and
                        diagnostics, and legal or regulatory compliance.
                        <br />
                        <br />
                        This may include providers such as Supabase, Langfuse, Sentry, Vercel, Cloudflare, PostHog and
                        AI model providers. We do not permit AI model providers to use your prompts or personal data to
                        train their general models unless you have expressly opted in.
                        <br />
                        <br />
                        We may also disclose data where required by law or as part of a merger, acquisition, or sale.
                        <br />
                        <br />
                      </div>
                    </div>
                    <div id="International-transfers" className="wrapper heading-paragraph">
                      <h2 className="h2">International transfers</h2>
                      <div className="regular-m">
                        Your data may be processed outside the UK. Where this happens, we use appropriate legal
                        safeguarYour data may be processed outside the country where it was collected, including outside
                        the UK, Saudi Arabia, or the UAE. Where this happens, we use appropriate legal safeguards, such
                        as the UK International Data Transfer Addendum or other lawful transfer mechanisms.
                        <br />
                        <br />
                        {
                          "For personal data collected in Saudi Arabia, transfers outside the Kingdom are made in line with the PDPL and its implementing regulations, including the use of standard contractual clauses and transfer risk assessments as required by the Saudi Data & AI Authority (SDAIA)."
                        }
                        <br />
                        <br />
                        For personal data collected in the UAE, transfers are made in line with Federal Decree-Law No.
                        45 of 2021, either to jurisdictions with an adequate level of protection or under appropriate
                        contractual safeguards and risk assessments as required by the UAE Data Office.ds, such as the
                        UK International Data Transfer Addendum or other lawful transfer mechanisms.
                      </div>
                    </div>
                    <div id="Retention" className="wrapper heading-paragraph">
                      <h2 className="h2">Retention</h2>
                      <div className="regular-m">We keep personal data only as long as reasonably necessary.</div>
                      <div className="regular-m">
                        If you delete your account, we will delete your account data from active systems within 30 days,
                        unless we need to keep some data for legal, security, fraud-prevention, or accounting reasons.
                        Backups may remain for a limited period after that.
                        <br />
                        <br />
                      </div>
                    </div>
                    <div id="Your-rights" className="wrapper heading-paragraph">
                      <h2 className="h2">Your rights</h2>
                      <div className="regular-m">You may have the right to:</div>
                      <ul role="list">
                        <li>
                          <div className="regular-m">Access your data</div>
                        </li>
                        <li>
                          <div className="regular-m">Correct your data</div>
                        </li>
                        <li>
                          <div className="regular-m">Delete your data</div>
                        </li>
                        <li>
                          <div className="regular-m">Restrict or object to processing</div>
                        </li>
                        <li>
                          <div className="regular-m">Request portability</div>
                        </li>
                        <li>
                          <div className="regular-m">Withdraw consent where we rely on consent</div>
                        </li>
                      </ul>
                      <div className="regular-m">
                        To exercise any of these rights, contact us at support@okbel.com.
                        <br />
                      </div>
                      <div className="regular-m">
                        You also have the right to complain to the Information Commissioner's Office (ICO).
                      </div>
                    </div>
                    <div id="Children" className="wrapper heading-paragraph">
                      <h2 className="h2">Children</h2>
                      <div className="regular-m">
                        Lexri AI is not directed to children under 13, and we do not knowingly collect their personal
                        data.
                      </div>
                    </div>
                    <div id="Security" className="wrapper heading-paragraph">
                      <h2 className="h2">Security</h2>
                      <div className="regular-m">
                        We use appropriate technical and organisational measures designed to protect personal data
                        against unauthorised access, loss, misuse, alteration, and disclosure. However, no method of
                        transmission or storage is completely secure, and we cannot guarantee absolute security.
                      </div>
                    </div>
                    <div id="Reporting-and-moderation" className="wrapper heading-paragraph">
                      <h2 className="h2">Reporting and moderation</h2>
                      <div className="regular-m">
                        Because the Service generates AI content, we provide an in-app mechanism for users to report
                        harmful, unsafe, or offensive content. We may review reports and take moderation action where
                        necessary.
                      </div>
                    </div>
                    <div id="Changes" className="wrapper heading-paragraph">
                      <h2 className="h2">Changes</h2>
                      <div className="regular-m">
                        We may update this Privacy Policy from time to time. The latest version will be posted in the
                        app or on our website.
                      </div>
                    </div>
                    <div className="wrapper buttons">
                      <Link href="/how-to-delete-your-account" className="navigation-button next w-inline-block">
                        <div className="navigation-button-content-wrapper next">
                          <div className="mono-xs-uppercase grey-40">Next</div>
                          <div className="medium-m">How to Delete Your Account</div>
                        </div>
                        <img
                          src={asset("/images/6662a7353a58cd17caa6b43b_Arrow-Right.svg")}
                          loading="lazy"
                          alt=""
                          className="icon-size-20"
                        />
                      </Link>
                    </div>
                  </div>
                  <div className="footer-2">
                    <div className="regular-s grey-40">Last Modified 1 month ago</div>
                    <a href="#" className="footer-link-4">
                      Licenses
                    </a>
                  </div>
                </div>
              </div>
              <div className="anchor-links-wrapper hide">
                <div className="mono-xs-uppercase grey-40">On this page</div>
                <div className="anchor-links">
                  <a href="#Who-we-are" className="anchor-link">
                    Prelude
                  </a>
                  <a href="#Paradigm-Shift" className="anchor-link">
                    Paradigm Shift
                  </a>
                  <a href="#" className="anchor-link">
                    Navigating the Whitepaper
                  </a>
                  <a href="#How-we-use-your-data" className="anchor-link">
                    Joining the Movement
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
