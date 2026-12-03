import type { Metadata } from "next";
import Script from "next/script";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ServiceLandingPage } from "@/components/service/ServiceLandingPage";
import { getService } from "@/lib/services";

const service = getService("pregnancy-antenatal-care")!;
const metaPixelId = "1387940653303189";

export const metadata: Metadata = {
  title: "Pregnancy & Antenatal Care in Nungambakkam, Chennai – The Birth Wave",
  description:
    "Routine and high-touch antenatal care structured around each trimester with Dr. Santoshi Nandigam at The Birth Wave, Nungambakkam, Chennai.",
  keywords: [
    "Pregnancy Care Chennai",
    "Antenatal Care Nungambakkam",
    "Obstetrician Chennai",
    "Dr. Santoshi Nandigam",
    "Normal Delivery Chennai",
    "Natural Birth Chennai",
    "Pregnancy Yoga Chennai",
  ],
  openGraph: {
    title: "Pregnancy & Antenatal Care in Nungambakkam, Chennai – The Birth Wave",
    description:
      "Personalised pregnancy care, from your first visit to birth with Dr. Santoshi Nandigam.",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s) {
            if (f.fbq) return;
            n = f.fbq = function() {
              n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n;
            n.push = n;
            n.loaded = true;
            n.version = '2.0';
            n.queue = [];
            t = b.createElement(e);
            t.async = true;
            t.src = v;
            s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
          }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${metaPixelId}');
          fbq('trackSingle', '${metaPixelId}', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          height={1}
          width={1}
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
        />
      </noscript>
      <Header />
      <ServiceLandingPage service={service} />
      <Footer />
    </>
  );
}
