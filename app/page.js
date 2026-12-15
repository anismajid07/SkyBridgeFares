import Header from "@/components/Header";
import HomeClient from "@/components/HomeClient";
import CallBanner from "@/components/CallBanner";
import Deals from "@/components/Deals";
import WhyUs from "@/components/WhyUs";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import Icon from "@/components/Icon";

export default function Home() {
  return (
    <>
      <Header />
      {/* Hero + search form, results card and popup (interactive) */}
      <HomeClient />
      <Deals />
      <WhyUs />
      <CallBanner />
      <Faq />
      <Footer />

      {/* Mobile sticky call bar */}
      <PhoneLink className="mobile-call">
        <Icon name="phone" size={18} /> Call Now: <PhoneText />
      </PhoneLink>
    </>
  );
}
