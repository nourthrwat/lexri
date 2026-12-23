import { BASE, asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Delete Your Account",
  description:
    'These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our")',
  openGraph: {
    title: "How to Delete Your Account",
    description:
      'These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our")',
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Delete Your Account",
    description:
      'These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our")',
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function HowToDeleteYourAccountPage() {
  return (
    <>
      <div className="w-layout-grid page-layout">
        <nav className="menu-2">
          <div className="menu-wrapper-2">
            <a href="#Delete-Your-Account-from-the-App" id="Who-we-are" className="menu-link">
              Delete Your Account from the App
            </a>
            <a href="#What-Data-Will-Be-Deleted" className="menu-link">
              What Data Will Be Deleted
            </a>
            <a href="#What-Data-May-Be-Retained" className="menu-link">
              What Data May Be Retained
            </a>
            <a href="#Can-t-Access-the-App" className="menu-link">
              Can't Access the App?
            </a>
            <a href="#Questions" className="menu-link">
              Questions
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
                  How to Delete Your Account
                  <br />
                </div>
              </main>
            </div>
            <div className="layout-wrapper">
              <div className="wrapper grow">
                <div className="wrapper content-footer">
                  <div className="content-wrapper">
                    <div id="Prelude" className="wrapper heading-paragraph">
                      <div className="regular-m">
                        As a user of Lexri, you're trusting us with your information. We understand this responsibility
                        and work hard to protect your information and put you in control.
                        <br />
                        {"‍"}
                        <br />
                        This page explains how to permanently delete your Lexri account and all associated data.
                      </div>
                    </div>
                    <div id="Paradigm-Shift" className="section-wrapper">
                      <div id="Delete-Your-Account-from-the-App" className="wrapper heading-paragraph">
                        <h2 className="h2">Delete Your Account from the App</h2>
                        <ol role="list">
                          <li>
                            <div className="regular-m">
                              <strong>Open the Lexri app</strong>
                              {" : Log in to your account."}
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">
                              <strong>Open App Setting Page</strong>
                              {" : Tap the setting icon in the top-right corner."}
                              <br />
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">
                              <strong>Go to Settings</strong>
                              {' : Select "Settings".'}
                              <br />
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">
                              <strong>Find Close Account</strong>
                              {' : Scroll down and tap "Close Account".'}
                              <br />
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">
                              <strong>Confirm deletion</strong>
                              {' : You will be asked to confirm your decision. Tap "Delete".'}
                              <br />
                            </div>
                          </li>
                          <li>
                            <div className="regular-m">
                              <strong>Account delete</strong>
                              {" : Your account and all associated data will be permanent delete."}
                            </div>
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div id="What-Data-Will-Be-Deleted" className="wrapper heading-paragraph">
                      <h2 className="h2">What Data Will Be Deleted</h2>
                      <div className="regular-m">
                        When you delete your account, the following data will be permanently removed:
                      </div>
                      <ul role="list">
                        <li>
                          <div className="regular-m">Account information (email address, profile details)</div>
                        </li>
                        <li>
                          <div className="regular-m">Chat history and conversations</div>
                        </li>
                        <li>
                          <div className="regular-m">Uploaded documents (PDFs)</div>
                        </li>
                        <li>
                          <div className="regular-m">AI-generated content and responses</div>
                        </li>
                        <li>
                          <div className="regular-m">App preferences and settings</div>
                        </li>
                      </ul>
                    </div>
                    <div id="What-Data-May-Be-Retained" className="wrapper heading-paragraph">
                      <h2 className="h2">What Data May Be Retained</h2>
                      <div className="regular-m">
                        Certain data may be retained for a limited period as required by law:
                      </div>
                      <ul role="list">
                        <li>
                          <div className="regular-m">
                            Transaction and billing records (up to 7 years, as required by UK tax and accounting
                            regulations)
                          </div>
                        </li>
                        <li>
                          <div className="regular-m">
                            Data necessary for legal compliance, fraud prevention, or resolving disputes
                          </div>
                        </li>
                      </ul>
                      <div className="regular-m">
                        This retained data is stored securely and is not used for any other purpose.
                      </div>
                    </div>
                    <div id="Can-t-Access-the-App" className="wrapper heading-paragraph">
                      <h2 className="h2">Can't Access the App?</h2>
                      <div className="regular-m">
                        If you are unable to access the Lexri app (for example, lost device or unable to log in), you
                        can request account deletion by email.
                        <br />
                        {"Send an email to: "}
                        <a href="mailto:support@lexri.com?subject=Can't%20Access%20the%20App">support@lexri.com</a>{" "}
                      </div>
                      <div className="regular-m">
                        {"Subject line: Account Deletion Request "}
                        <br />
                        <br />
                        Include in your email:
                        <br />
                      </div>
                      <ul role="list">
                        <li>
                          <div className="regular-m">The email address registered with your Lexri account</div>
                        </li>
                        <li>
                          <div className="regular-m">A brief statement requesting account deletion</div>
                        </li>
                      </ul>
                      <div className="regular-m">Our team will verify your identity and process your request.</div>
                    </div>
                    <div id="Questions" className="wrapper heading-paragraph">
                      <h2 className="h2">Questions?</h2>
                      <div className="regular-m">
                        {
                          "If you have any questions about the account deletion process or your data, please contact us at "
                        }
                        <a href="mailto:support@lexri.com?subject=Questions">support@lexri.com</a>
                        .
                        <br />
                      </div>
                    </div>
                    <div className="wrapper buttons">
                      <Link href="/support" className="navigation-button next w-inline-block">
                        <div className="navigation-button-content-wrapper next">
                          <div className="mono-xs-uppercase grey-40">Next</div>
                          <div className="medium-m">Support</div>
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
                </div>
              </div>
              <div className="anchor-links-wrapper hide">
                <div className="mono-xs-uppercase grey-40">On this page</div>
                <div className="anchor-links">
                  <a href="#Prelude" className="anchor-link">
                    Prelude
                  </a>
                  <a href="#Paradigm-Shift" className="anchor-link">
                    Paradigm Shift
                  </a>
                  <a href="#" className="anchor-link">
                    Navigating the Whitepaper
                  </a>
                  <a href="#What-Data-Will-Be-Deleted" className="anchor-link">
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
