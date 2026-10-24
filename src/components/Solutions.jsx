import { PackageIcon, WrenchIcon, GiftIcon } from "./Icons.jsx";

const SOLUTIONS = [
  {
    Icon: PackageIcon,
    title: "Protótipos",
    description:
      "Valide seu produto antes de produzir em escala, com rapidez e custo baixo.",
  },
  {
    Icon: WrenchIcon,
    title: "Peças técnicas",
    description:
      "Suportes, engrenagens e reposição de peças com boa resistência e precisão.",
  },
  {
    Icon: GiftIcon,
    title: "Miniaturas e presentes",
    description:
      "Personagens, troféus e itens personalizados com o seu nome ou a sua logo.",
  },
];

export default function Solutions() {
  return (
    <section id="solucoes" className="section">
      <div className="container">
        <header className="section__header">
          <span className="eyebrow">Soluções</span>
          <h2>Sob medida para você</h2>
          <p>
            Impressão 3D com acabamento de qualidade. A <strong>ForgeRaven 3D</strong>{" "}
            transforma o seu modelo digital em um objeto real, do jeito que você
            precisa.
          </p>
        </header>

        <div className="grid grid--3">
          {SOLUTIONS.map(({ Icon, title, description }) => (
            <article key={title} className="card solution">
              <Icon className="solution__icon" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
