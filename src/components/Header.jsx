import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Soluções", href: "#solucoes" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Preços", href: "#precos" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuOpen = () => setIsMenuOpen(true);
  const handleMenuClose = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#home" className="header__brand">
          <img src="/logo.png" alt="Logo ForgeRaven 3D" />
          <span>ForgeRaven 3D</span>
        </a>

        <nav className="header__nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <a href="#contato" className="header__login">
            Login
          </a>
          <a href="#contato" className="btn btn--primary btn--small">
            Orçamento ›
          </a>
        </div>

        <button
          type="button"
          className="header__toggle"
          onClick={handleMenuOpen}
          aria-label="Abrir menu"
        >
          ☰
        </button>
      </div>

      <div className={`menu ${isMenuOpen ? "is-open" : ""}`}>
        <button
          type="button"
          className="menu__close"
          onClick={handleMenuClose}
          aria-label="Fechar menu"
        >
          ✕
        </button>

        <nav className="menu__nav">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleMenuClose}>
              {link.label}
            </a>
          ))}
          <a href="#contato" className="menu__login" onClick={handleMenuClose}>
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}
