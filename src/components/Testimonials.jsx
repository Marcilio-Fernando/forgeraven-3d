import { StarIcon } from "./Icons.jsx";

const STAR_COUNT = 5;

const TESTIMONIALS = [
  {
    name: "Kety Bonatto",
    role: "Cliente",
    photo: "/clientes/kety.jpg",
    text: "Peças com acabamento impecável e atendimento super atencioso. Amei!",
  },
  {
    name: "Antonio Carlos",
    role: "Cliente",
    photo: "/clientes/antonio.jpg",
    text: "A ForgeRaven 3D entrega qualidade e precisão em cada detalhe. Recomendo!",
  },
  {
    name: "Sandro Ramos",
    role: "Cliente",
    photo: "/clientes/sandro.jpg",
    text: "Prazo cumprido e resultado melhor do que eu esperava. Loja nota 10!",
  },
];

// A lista é duplicada: a animação percorre metade do trilho e reinicia sem pular
const LOOP_ITEMS = [...TESTIMONIALS, ...TESTIMONIALS];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section section--tint">
      <div className="container">
        <header className="section__header">
          <span className="eyebrow">Opinião de quem conhece</span>
          <h2>Cada cliente importa!</h2>
          <p>
            Veja o que nossos clientes dizem sobre o trabalho e o atendimento da
            ForgeRaven 3D.
          </p>
        </header>
      </div>

      <div className="carousel">
        <div className="carousel__track">
          {LOOP_ITEMS.map((item, index) => (
            <blockquote key={index} className="testimonial">
              <img src={item.photo} alt={`Foto de ${item.name}`} />
              <p>{item.text}</p>
              <div className="testimonial__stars">
                {Array.from({ length: STAR_COUNT }, (_, starIndex) => (
                  <StarIcon key={starIndex} />
                ))}
              </div>
              <cite>{item.name}</cite>
              <span>{item.role}</span>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
