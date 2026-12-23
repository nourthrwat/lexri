import { BASE, asset } from "@/lib/asset";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support",
  description:
    "Okbel Limited is the controller of your personal data for Lexri AI. Contact: Okbel Limited 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom",
  openGraph: {
    title: "Support",
    description:
      "Okbel Limited is the controller of your personal data for Lexri AI. Contact: Okbel Limited 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Support",
    description:
      "Okbel Limited is the controller of your personal data for Lexri AI. Contact: Okbel Limited 3rd Floor, 45 Albemarle Street, London, W1S 4JL, United Kingdom",
    images: ["/images/65cc8127585d6f8bf8ef79ed_preview-2-.png"],
  },
};

export default function SupportPage() {
  return (
    <>
      <div className="w-layout-grid page-layout">
        <nav className="menu-2">
          <div className="menu-wrapper-2">
            <a href="#Who-we-are" className="menu-link">
              Lexri AI Support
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
                <div className="banner-heading white max-width-320">Support</div>
              </main>
            </div>
            <div className="layout-wrapper">
              <div className="wrapper grow">
                <div className="wrapper content-footer">
                  <div className="content-wrapper">
                    <div id="Who-we-are" className="wrapper heading-paragraph">
                      <h2 className="h2">Lexri AI Support</h2>
                      <div className="regular-m">
                        Welcome to the official support page for Lexri AI.
                        <br />
                        <br />
                        If you need help using the app, have questions, or want to report a bug, please contact our
                        support team.
                      </div>
                      <div className="regular-m">
                        Support Email
                        <br />
                        <a href="mailto:support@lexri.com?subject=Support">support@lexri.com</a>
                      </div>
                      <div className="regular-m">
                        We typically respond within 24–48 hours.
                        <br />
                        <br />
                        Thank you for using Lexri AI.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="anchor-links-wrapper hide">
                <div className="mono-xs-uppercase grey-40">On this page</div>
                <div className="anchor-links">
                  <a href="#Who-we-are" className="anchor-link">
                    Prelude
                  </a>
                  <a href="#" className="anchor-link">
                    Paradigm Shift
                  </a>
                  <a href="#" className="anchor-link">
                    Navigating the Whitepaper
                  </a>
                  <a href="#" className="anchor-link">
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
