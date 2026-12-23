import { BASE, asset } from "@/lib/asset";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Lexri | Terms and Conditions",
  description:
    'These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our")',
  openGraph: {
    title: "Lexri | Terms and Conditions",
    description:
      'These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our")',
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lexri | Terms and Conditions",
    description:
      'These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our")',
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <div className="w-layout-grid page-layout">
        <nav className="menu-2">
          <div className="menu-wrapper-2">
            <a href="#Who-we-are" id="Who-we-are" className="menu-link">
              Who we are
            </a>
            <a href="#Eligibility" className="menu-link">
              Eligibility
            </a>
            <a href="#The-Service" className="menu-link">
              The Service
            </a>
            <a href="#Accounts" className="menu-link">
              Accounts
            </a>
            <a href="#Payments-and-subscriptions" className="menu-link">
              Payments and subscriptions
            </a>
            <a href="#Your-content" className="menu-link">
              Your content
            </a>
            <a href="#Acceptable-use" className="menu-link">
              Acceptable use
            </a>
            <a href="#Suspension-and-termination" className="menu-link">
              Suspension and termination
            </a>
            <a href="#Intellectual-property" className="menu-link">
              Intellectual property
            </a>
            <a href="#Liability" className="menu-link">
              Liability
            </a>
            <a href="#Apple-and-Google" className="menu-link">
              Apple and Google
            </a>
            <a href="#Law" className="menu-link">
              Law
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
                  Terms and Conditions
                  <br />
                </div>
              </main>
            </div>
            <div className="layout-wrapper">
              <div className="wrapper grow">
                <div className="wrapper content-footer">
                  <div className="content-wrapper">
                    <div id="Prelude" className="wrapper heading-paragraph">
                      <h2 className="h2">Who we are</h2>
                      <div className="regular-m">
                        These Terms apply to your use of the Lexri AI app and related services ("Service"). The Service
                        is provided by Okbel Limited, company number 17024660, registered office: 3rd Floor, 45
                        Albemarle Street, London, W1S 4JL, United Kingdom ("we", "us", "our").
                        <br />
                        <br />
                        By downloading, accessing, or using the Service, you agree to these Terms and our Privacy
                        Policy.
                      </div>
                    </div>
                    <div id="Paradigm-Shift" className="section-wrapper">
                      <div id="Eligibility" className="wrapper heading-paragraph">
                        <h2 className="h2">Eligibility</h2>
                        <div className="regular-m">
                          You must be at least 13 years old to use the Service. If you are under 18, you must have
                          permission from your parent or legal guardian.
                        </div>
                      </div>
                    </div>
                    <div id="The-Service" className="wrapper heading-paragraph">
                      <h2 className="h2">The Service</h2>
                      <div className="regular-m">
                        Lexri AI provides AI-powered tools for educational, research, productivity, and creative
                        purposes.
                        <br />
                        <br />
                        Important: AI output may be inaccurate, incomplete, biased, or inappropriate. You must use your
                        own judgment and independently verify any output before relying on it.
                        <br />
                        <br />
                        The Service does not provide medical, legal, financial, or other professional advice.
                      </div>
                    </div>
                    <div id="Accounts" className="wrapper heading-paragraph">
                      <h2 className="h2">Accounts</h2>
                      <div className="regular-m">
                        You must provide accurate account information and keep your login credentials secure.
                        <br />
                        <br />
                        {"If you create an account, you may request deletion in the app or at "}
                        <Link href="/licenses/how-to-delete-your-account">
                          www.lexri.com/licenses/how-to-delete-your-account
                        </Link>
                        .
                        <br />
                        <br />
                        We may retain limited data where required for legal, security, fraud-prevention, or accounting
                        reasons.
                      </div>
                    </div>
                    <div id="Payments-and-subscriptions" className="wrapper heading-paragraph">
                      <h2 className="h2">Payments and subscriptions</h2>
                      <div className="regular-m">
                        Some features may require payment. Prices, billing periods, and any trial terms will be shown
                        before purchase.
                        <br />
                        <br />
                        {
                          "Subscriptions renew automatically unless cancelled at least 24 hours before the end of the current billing period. "
                        }
                        <br />
                        <br />
                        Payments, subscription management, cancellation, and refunds for in-app purchases are handled
                        through the relevant app store, subject to its rules and applicable law.
                      </div>
                    </div>
                    <div id="Your-content" className="wrapper heading-paragraph">
                      <h2 className="h2">Your content</h2>
                      <div className="regular-m">
                        {'You keep ownership of content you submit to the Service ("Input"). '}
                        <br />
                        <br />
                        You give us a non-exclusive licence to use your Input and related output only as needed to
                        operate, secure, support, moderate, and improve the Service as described in our Privacy Policy.
                        <br />
                        <br />
                        Subject to law and third-party rights, we assign to you our rights in output generated for you.
                        We do not guarantee that output is unique, accurate, or non-infringing.
                        <br />
                        <br />
                        You are responsible for your Input, your use of the Service, and your use of any output.
                      </div>
                    </div>
                    <div id="Acceptable-use" className="wrapper heading-paragraph">
                      <h2 className="h2">Acceptable use</h2>
                      <div className="regular-m">
                        You must not use the Service to create, request, upload, or share content that is unlawful or
                        harmful. This includes content that:
                        <br />
                      </div>
                      <ul role="list">
                        <li>
                          <div className="regular-m">Infringes intellectual property or privacy rights</div>
                        </li>
                        <li>
                          <div className="regular-m">Is defamatory, hateful, abusive, threatening, or deceptive</div>
                        </li>
                        <li>
                          <div className="regular-m">Sexualises or exploits children</div>
                        </li>
                        <li>
                          <div className="regular-m">Contains pornography or non-consensual intimate content</div>
                        </li>
                        <li>
                          <div className="regular-m">
                            Promotes self-harm, violence, criminal activity, malware, or fraud
                          </div>
                        </li>
                        <li>
                          <div className="regular-m">Impersonates others in a misleading way</div>
                        </li>
                        <li>
                          <div className="regular-m">Creates harmful or deceptive deepfakes</div>
                        </li>
                        <li>
                          <div className="regular-m">
                            Attempts to bypass safety features, reverse engineer, or misuse the Service
                            <br />
                          </div>
                        </li>
                      </ul>
                    </div>
                    <div id="Suspension-and-termination" className="wrapper heading-paragraph">
                      <h2 className="h2">Suspension and termination</h2>
                      <div className="regular-m">
                        We may suspend or terminate your access if you breach these Terms, create legal or security
                        risk, or where required by law or platform/provider requirements.
                        <br />
                        <br />
                        You may stop using the Service at any time.
                        <br />
                      </div>
                    </div>
                    <div id="Intellectual-property" className="wrapper heading-paragraph">
                      <h2 className="h2">Intellectual property</h2>
                      <div className="regular-m">
                        {
                          "We own all rights in the Service, except your Input and rights assigned to you in output under these Terms. "
                        }
                        <br />
                        <br />
                        We give you a limited, personal, non-transferable, revocable licence to use the Service in
                        accordance with these Terms.
                      </div>
                    </div>
                    <div id="Liability" className="wrapper heading-paragraph">
                      <h2 className="h2">Liability</h2>
                      <div className="regular-m">
                        Nothing in these Terms limits or excludes liability that cannot legally be excluded, including
                        liability for fraud, fraudulent misrepresentation, death or personal injury caused by
                        negligence, or your statutory consumer rights.
                        <br />
                        <br />
                        {
                          'Subject to that, the Service is provided on an "as available" basis. We do not guarantee uninterrupted availability or error-free or accurate output. '
                        }
                        <br />
                        <br />
                        Our total liability to you will not exceed the greater of the amount you paid us in the previous
                        12 months or £100.
                      </div>
                    </div>
                    <div id="Apple-and-Google" className="wrapper heading-paragraph">
                      <h2 className="h2">Apple and Google</h2>
                      <div className="regular-m">
                        These Terms are between you and us, not Apple or Google, except where platform terms say
                        otherwise.
                        <br />
                        <br />
                        If you use the app on an Apple device, Apple has no obligation to provide maintenance or support
                        and is a third-party beneficiary of these Terms.
                        <br />
                        <br />
                      </div>
                    </div>
                    <div id="Law" className="wrapper heading-paragraph">
                      <h2 className="h2">Law</h2>
                      <div className="regular-m">
                        These Terms are governed by the laws of England and Wales, except where mandatory consumer laws
                        in your country of residence apply.
                      </div>
                    </div>
                    <div className="wrapper buttons">
                      <Link href="/privacy-policy" className="navigation-button next w-inline-block">
                        <div className="navigation-button-content-wrapper next">
                          <div className="mono-xs-uppercase grey-40">Next</div>
                          <div className="medium-m">Privacy Policy</div>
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
                  <a href="#The-Service" className="anchor-link">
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
