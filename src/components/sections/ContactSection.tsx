import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageCircle, Send } from "lucide-react";
import { t, type PortfolioLocale } from "../../data/translations";
import { CyberButton } from "../ui/CyberButton";

interface ContactSectionProps {
  locale: PortfolioLocale;
}

export function ContactSection({ locale }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendToWhatsApp = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = `${t(locale, "waGreeting")} ${name} (${email}).\n\n${message}`;
    const url = `https://wa.me/6287753673821?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="kontak" className="section-block contact-section section-anchor">
      <div className="section-shell">
        <div className="section-marker hud-mono"><span>04</span><span className="section-marker__line" /><span>{t(locale, "contactKicker")}</span></div>
        <div className="contact-panel">
          <div className="contact-copy-column">
            <span className="contact-orbit" aria-hidden="true" />
            <p className="section-overline hud-mono">CHANNEL / OPEN</p>
            <h2 className="section-heading"><span>{t(locale, "contactTitle")}</span></h2>
            <p className="contact-copy">{t(locale, "contactCopy")}</p>
            <div className="contact-direct-links">
              <a href="mailto:kmlyusuf3@gmail.com" className="contact-direct-link">
                <span className="contact-direct-link__icon"><Mail size={17} aria-hidden="true" /></span>
                <span><small>EMAIL</small><strong>kmlyusuf3@gmail.com</strong></span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href="https://wa.me/6287753673821" target="_blank" rel="noopener noreferrer" className="contact-direct-link">
                <span className="contact-direct-link__icon"><MessageCircle size={17} aria-hidden="true" /></span>
                <span><small>WHATSAPP</small><strong>{t(locale, "contactDirect")}</strong></span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={sendToWhatsApp}>
            <div className="contact-form__head hud-mono"><span>MESSAGE / 01</span><span className="form-status"><i aria-hidden="true" /> ENCRYPTED CHANNEL</span></div>
            <label htmlFor="sender-name">{t(locale, "formName")}</label>
            <input id="sender-name" name="name" autoComplete="name" placeholder={t(locale, "formNamePlaceholder")} value={name} onChange={(event) => setName(event.target.value)} required />
            <label htmlFor="sender-email">{t(locale, "formEmail")}</label>
            <input id="sender-email" name="email" type="email" autoComplete="email" placeholder={t(locale, "formEmailPlaceholder")} value={email} onChange={(event) => setEmail(event.target.value)} required />
            <label htmlFor="sender-message">{t(locale, "formMessage")}</label>
            <textarea id="sender-message" name="message" rows={4} placeholder={t(locale, "formMessagePlaceholder")} value={message} onChange={(event) => setMessage(event.target.value)} required />
            <CyberButton type="submit" className="contact-submit">
              <Send size={15} aria-hidden="true" /> {t(locale, "formSubmit")} <ArrowUpRight size={15} aria-hidden="true" />
            </CyberButton>
            <small className="contact-form-note">{t(locale, "formNote")}</small>
          </form>
        </div>
      </div>
    </section>
  );
}
