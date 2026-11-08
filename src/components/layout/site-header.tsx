import { BrandMark } from "@/components/layout/brand-mark";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Icon } from "@/components/ui/icon";
import { appUrl, siteConfig } from "@/config/site";

const links = [
  { href: "#features", label: "Automations" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "Questions" },
];

export function SiteHeader() {
  const cta = appUrl
    ? {
        href: appUrl + "/api/auth/signin",
        label: "Sign in",
        icon: "arrow-up-right" as const,
      }
    : {
        href: "#demo",
        label: "Explore the demo",
        icon: "arrow-down" as const,
      };

  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <a className="brand" href="#top">
          <BrandMark />
          {siteConfig.name}
        </a>
        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <a className="button small" href={cta.href}>
            {cta.label}
            <Icon name={cta.icon} />
          </a>
          <MobileMenu links={links} cta={cta} />
        </div>
      </nav>
    </header>
  );
}
