import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navSections } from "@/data/nav";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/types/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

interface HeaderProps {
  locale: Locale;
  common: Dictionary["common"];
}

export function Header({ locale, common }: HeaderProps) {
  const links = navSections.map((id) => ({
    href: `#${id}`,
    label: common.nav[id],
  }));

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}`} className="flex items-center gap-3 font-medium">
          <Logo height={20} className="text-accent" />
          {common.brand}
        </Link>
        <NavLinks links={links} label={common.nav.label} />
        <div className="flex items-center gap-3">
          <LanguageSwitcher
            current={locale}
            target={locale === "en" ? "fa" : "en"}
            targetName={common.language.target}
          />
          <MobileMenu
            links={links}
            label={common.nav.label}
            openLabel={common.menu.open}
            closeLabel={common.menu.close}
          />
        </div>
      </Container>
    </header>
  );
}
