import PhoneLink, { PhoneText } from "./PhoneLink";
import Icon from "./Icon";

export default function CallBanner() {
  return (
    <section className="call-banner">
      <div className="container">
        <div className="call-banner-inner">
          <div className="call-banner-left">
            <div className="call-banner-icon"><Icon name="headset" size={30} /></div>
            <div>
              <h2>Unpublished phone-only fares</h2>
              <p>Our travel experts can find deals you won&apos;t see online. Available 24/7.</p>
            </div>
          </div>
          <PhoneLink className="btn btn-cta btn-lg">
            <Icon name="phone" size={20} /> <PhoneText />
          </PhoneLink>
        </div>
      </div>
    </section>
  );
}
