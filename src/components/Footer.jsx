import { InstagramIcon, FacebookIcon, YoutubeIcon } from "./Icons.jsx";

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/forgeraven3d/", Icon: InstagramIcon },
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "YouTube", href: "#", Icon: YoutubeIcon },
];

const FOOTER_COLUMNS = [
  { title: "Empresa", links: ["Sobre nós", "Faça parte do time", "Blog"] },
  { title: "Soluções", links: ["Protótipos", "Peças técnicas", "Miniaturas"] },
  { title: "Recursos", links: ["Orçamento", "Materiais", "Perguntas frequentes"] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong>ForgeRaven 3D</strong>
          <div className="footer__social">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {FOOTER_COLUMNS.map((column) => (
          <div key={column.title} className="footer__column">
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link}>
                  <a href="#contato">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="footer__copy">
        Feito com ♥ pela ForgeRaven 3D. Todos os direitos reservados.
      </p>
    </footer>
  );
}
