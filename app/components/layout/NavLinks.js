"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "../i18n/LanguageProvider";

const NavLinks = ({ color = "dark" }) => {
  const pathname = usePathname();
  const { t } = useLanguage();

  const baseClass =
    color === "light" ? "nav-link nav-link-light" : "nav-link";

  const isActive = (path) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  const items = [
    { href: "/", label: t.nav.home, title: "Khodiyar Oil Mill Home" },
    { href: "/product", label: t.nav.product, title: "Pure Groundnut Oil Products" },
    { href: "/process", label: t.nav.process, title: "Traditional Oil Making Process" },
    { href: "/guides", label: t.nav.guides, title: "Groundnut Oil Purity Guides" },
    { href: "/about", label: t.nav.about, title: "About Khodiyar Oil Mill" },
    { href: "/faq", label: t.nav.faq, title: "Frequently Asked Questions" },
    { href: "/contact", label: t.nav.contact, title: "Contact Khodiyar Oil Mill" },
  ];

  return (
    <>
      {items.map((item) => (
        <li className="nav-item" key={item.href}>
          <Link
            href={item.href}
            className={`${baseClass} ${isActive(item.href) ? "active" : ""}`}
            aria-current={isActive(item.href) ? "page" : undefined}
            title={item.title}
          >
            {item.label}
          </Link>
        </li>
      ))}
    </>
  );
};

export default NavLinks;
