import { BrandMark } from "@/components/layout/brand-mark";
import { Icon } from "@/components/ui/icon";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="shell footer">
      <div className="footer-brand">
        <a className="brand" href="#top">
          <BrandMark />
          {siteConfig.name}
        </a>
        <p>Thoughtful automation for everyday work.</p>
        <small>
          © {new Date().getFullYear()} {siteConfig.name}
        </small>
      </div>
      <nav aria-label="Footer navigation">
        <a href="#features">Automations</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">Questions & availability</a>
        <a className="to-top" href="#top">
          Back to top
          <Icon name="arrow-up" />
        </a>
      </nav>
    </footer>
  );
}
