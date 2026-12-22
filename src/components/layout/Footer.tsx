import { ArrowUp, BriefcaseBusiness, Code2, Mail, Send } from "lucide-react";
import { t, type PortfolioLocale } from "../../data/translations";
import { portfolioLabels, type PortfolioView } from "../../data/portfolioLabels";

interface FooterProps {
  locale: PortfolioLocale;
  portfolioView: PortfolioView;
}

export function Footer({ locale, portfolioView }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <a className="footer-brand" href="#home" aria-label="Yusuf Kamal, kembali ke atas">YK<span>.</span></a>
        <p>{portfolioView === "designer" ? portfolioLabels[locale].footerMotto : t(locale, "footerMotto")}</p>
        <a className="back-to-top" href="#home" aria-label={t(locale, "scrollHint")}>
          <ArrowUp size={17} aria-hidden="true" />
        </a>
      </div>
      <div className="site-footer__bottom">
        <span>© 2026 Yusuf Kamal</span>
        <div className="footer-socials" aria-label={t(locale, "ariaSocialLinks")}>
          <a href="https://github.com/kmlyusuf3-star/" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Code2 size={16} /></a>
          <a href="https://www.linkedin.com/in/kamalyusuf3/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><BriefcaseBusiness size={16} /></a>
          <a href="https://t.me/yusfenn" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><Send size={16} /></a>
          <a href="mailto:kmlyusuf3@gmail.com" aria-label="Email"><Mail size={16} /></a>
        </div>
        <span className="footer-status"><i aria-hidden="true" /> {t(locale, "systemReady")}</span>
      </div>
    </footer>
  );
}
