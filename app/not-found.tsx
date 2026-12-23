import type { Metadata } from "next";
import Link from "next/link";
import BodyClass from "@/components/webflow/BodyClass";

export const metadata: Metadata = {
  title: "Page not found | Lexri",
  openGraph: {
    title: "Page not found | Lexri",
  },
  twitter: {
    card: "summary_large_image",
    title: "Page not found | Lexri",
  },
};

export default function NotFoundPage() {
  return (
    <>
      <BodyClass name="body-white" />
      <div className="utility-page-wrap">
        <div className="utility-page-content w-form">
          <div className="_404-content">
            <h1 className="hero-text">Scan to download app</h1>
            <div>
              Use your mobile phone to scan the QR code below to be redirected to app store or play store to download
              Lexri
            </div>
          </div>
          <Link href="/" className="button black w-button">
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
}
