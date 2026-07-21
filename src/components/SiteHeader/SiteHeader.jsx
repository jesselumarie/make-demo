import Brand from "../Brand/Brand.jsx";
import Button from "../Button/Button.jsx";
import IconButton from "../IconButton/IconButton.jsx";
import NavLink from "../NavLink/NavLink.jsx";

const defaultLinks = [
  { href: "#routes", label: "Routes" },
  { href: "#ritual", label: "The ritual" },
  { href: "#field-notes", label: "Field notes" },
];

export default function SiteHeader({
  brand = "Fieldnote",
  ctaLabel = "Find a route",
  links = defaultLinks,
  menuOpen = false,
  onMenuToggle,
  onNavigate,
}) {
  return (
    <header className="site-header">
      <Brand label={brand} href="#top" />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <NavLink href={link.href} label={link.label} key={link.href} />
        ))}
      </nav>
      <Button
        label={ctaLabel}
        variant="header"
        icon="arrow"
        href="#routes"
      />
      <IconButton
        label={menuOpen ? "Close menu" : "Open menu"}
        icon={menuOpen ? "close" : "menu"}
        expanded={menuOpen}
        onClick={onMenuToggle}
      />
      <div className={`mobile-nav${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen}>
        {links.map((link) => (
          <NavLink
            href={link.href}
            label={link.label}
            key={link.href}
            onClick={onNavigate}
          />
        ))}
      </div>
    </header>
  );
}
