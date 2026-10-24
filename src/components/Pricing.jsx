import { CheckIcon } from "./Icons.jsx";

// Valores de exemplo: ajuste para os preços reais da loja
const PLANS = [
  {
    name: "Básico",
    description: "Ideal para peças únicas e testes rápidos.",
    price: "R$ 29,90",
    priceNote: "a partir de",
    buttonLabel: "Pedir agora",
    features: ["Material PLA", "Entrega em até 7 dias", "Acabamento básico"],
  },
  {
    name: "Premium",
    description: "Para quem imprime com frequência e quer prioridade.",
    price: "R$ 149,90",
    priceNote: "/mês",
    buttonLabel: "Assinar agora",
    badge: "Mais escolhido",
    isFeatured: true,
    features: [
      "Materiais PLA, PETG e ABS",
      "Prioridade na fila de impressão",
      "Acabamento reforçado",
    ],
  },
  {
    name: "Empresarial",
    description: "Peças em volume para a sua empresa. Aprimore seu fluxo.",
    price: "Sob consulta",
    priceNote: "",
    buttonLabel: "Falar com a gente",
    features: ["Lotes personalizados", "Nota fiscal", "Atendimento dedicado"],
  },
];

export default function Pricing() {
  return (
    <section id="precos" className="section">
      <div className="container">
        <header className="section__header">
          <span className="eyebrow">Planos e preços</span>
          <h2>Nossos planos</h2>
        </header>

        <div className="grid grid--3 grid--plans">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`plan ${plan.isFeatured ? "plan--featured" : ""}`}
            >
              {plan.badge && <span className="plan__badge">{plan.badge}</span>}

              <h3>{plan.name}</h3>
              <p className="plan__description">{plan.description}</p>

              <p className="plan__price">
                <strong>{plan.price}</strong>
                <span>{plan.priceNote}</span>
              </p>

              <a
                href="#contato"
                className={`btn btn--full ${
                  plan.isFeatured ? "btn--primary" : "btn--outline"
                }`}
              >
                {plan.buttonLabel}
              </a>

              <ul className="plan__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <CheckIcon />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
