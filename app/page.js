import Header from "@/components/Header";
import HomeClient from "@/components/HomeClient";
import CallBanner from "@/components/CallBanner";
import Deals from "@/components/Deals";
import WhyUs from "@/components/WhyUs";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import PhoneLink, { PhoneText } from "@/components/PhoneLink";
import Icon from "@/components/Icon";
import { getFlightDeals } from "@/lib/fetchDeals";

export const revalidate = 259200; // 72 hours (3 days) ISR cache

export default async function Home() {
  const { deals, lastUpdated } = await getFlightDeals();

  return (
    <>
      <Header />
      {/* Hero + search form, results card and popup (interactive) */}
      <HomeClient />
      <Deals deals={deals} lastUpdated={lastUpdated} />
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
