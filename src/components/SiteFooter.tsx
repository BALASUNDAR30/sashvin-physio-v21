import Image from "next/image";
import Link from "next/link";
import { BookButton } from "./BookButton";
import { FacebookIcon, InstagramIcon, PhoneIcon, UserIcon, WhatsAppIcon, YouTubeIcon } from "./icons";
import { ScrollNav } from "./ScrollNav";
import { CLINIC, SERVICES, serviceHref } from "@/lib/site";

export function SiteFooter() {
  const { socialInstagram: ig, socialFacebook: fb, socialYoutube: yt } = CLINIC;
  const hasSocials = !!(ig || fb || yt);

  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <div className="footer-brand">
              <Image src="/images/logo.png" alt="Sashvin Physio" width={44} height={44} />
              <div>
                <strong>{CLINIC.name}</strong>
                <span className="footer-brand-sub">{CLINIC.subtitle}</span>
              </div>
            </div>
            <p className="footer-desc">
              Healing through hands. Restoring through movement. Assessment-led physiotherapy, chiropractic, osteopathy, FDM therapy, and sports rehabilitation in SIT – Tiruchirappalli.
            </p>
            <p className="footer-contact-line">
              <strong>Clinic Hours:</strong>
              <br />
              Morning: {CLINIC.hoursMorning}
              <br />
              Evening: {CLINIC.hoursEvening}
              <br />
              {CLINIC.hoursSunday}
            </p>
            {hasSocials && (
              <div className="social-links" aria-label="Social Media">
                {ig && (
                  <a href={ig} target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
                    <InstagramIcon />
                  </a>
                )}
                {fb && (
                  <a href={fb} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook">
                    <FacebookIcon />
                  </a>
                )}
                {yt && (
                  <a href={yt} target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
                    <YouTubeIcon />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="footer-col">
            <h4>Services &amp; Care</h4>
            <ul className="footer-links">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)}>{s.listTitle}</Link>
                </li>
              ))}
              <li>
                <Link href="/conditions-we-treat/">Conditions We Treat</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link href="/about-us/">About Us</Link></li>
              <li><Link href="/our-clinic-team/">Our Clinic &amp; Team</Link></li>
              <li><Link href="/patient-guide/">Patient Guide</Link></li>
              <li><Link href="/reviews-testimonials/">Reviews &amp; Testimonials</Link></li>
              <li><Link href="/contact-us/">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit &amp; Contact</h4>
            <p className="footer-contact-line">{CLINIC.addressDisplay}</p>
            <p className="footer-contact-line footer-phones">
              <a href={`tel:${CLINIC.phoneHref}`} className="footer-phone-link">{CLINIC.phoneDisplay}</a>
              <br />
              <a href={`tel:${CLINIC.phoneSecondaryHref}`} className="footer-phone-link">{CLINIC.phoneSecondaryDisplay}</a>
            </p>
            {CLINIC.email && (
              <p className="footer-contact-line">
                <a href={`mailto:${CLINIC.email}`} className="footer-email-link">{CLINIC.email}</a>
              </p>
            )}
            <div className="footer-cta-row">
              <BookButton className="btn btn-primary btn-sm">Book Appointment</BookButton>
              <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa-footer btn-sm">WhatsApp</a>
            </div>
            {CLINIC.googleMapsUrl && (
              <p className="footer-maps-row">
                <a href={CLINIC.googleMapsUrl} target="_blank" rel="noopener noreferrer">View Location on Google Maps &rarr;</a>
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>
              &copy; {new Date().getFullYear()} {CLINIC.name} ({CLINIC.subtitle}). All rights reserved.
            </span>
            <span>Educational content does not replace an in-person clinical diagnosis.</span>
            <a href="/admin/login/" className="footer-login-btn" rel="nofollow">
              <UserIcon size={16} />
              <span>Login</span>
            </a>
          </div>
        </div>
      </footer>

      <nav className="floating-contact-dock" aria-label="Quick Contact">
        <a href={`tel:${CLINIC.phoneHref}`} className="fcd-btn fcd-call" aria-label="Call Sashvin Physio" title={`Call ${CLINIC.phoneDisplay}`}>
          <PhoneIcon />
        </a>
        {ig && (
          <a href={ig} target="_blank" rel="noopener noreferrer" className="fcd-btn fcd-ig" aria-label="Sashvin Physio on Instagram" title="Instagram">
            <InstagramIcon size={26} color="#FFFFFF" />
          </a>
        )}
        {fb && (
          <a href={fb} target="_blank" rel="noopener noreferrer" className="fcd-btn fcd-fb" aria-label="Sashvin Physio on Facebook" title="Facebook">
            <FacebookIcon size={26} color="#FFFFFF" />
          </a>
        )}
        <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="fcd-btn fcd-wa" aria-label="Chat with Sashvin Physio on WhatsApp" title="WhatsApp">
          <WhatsAppIcon size={22} />
        </a>
      </nav>

      <ScrollNav />

      <div className="mobile-sticky-bar" aria-label="Quick Mobile Actions">
        <a href={`tel:${CLINIC.phoneHref}`} className="msb-btn msb-call">Call</a>
        <a href={CLINIC.whatsappHref} target="_blank" rel="noopener noreferrer" className="msb-btn msb-wa">WhatsApp</a>
        <BookButton className="msb-btn msb-book">Book Now</BookButton>
      </div>
    </>
  );
}
