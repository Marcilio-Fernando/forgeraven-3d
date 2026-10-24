import { useState } from "react";

const EMPTY_FORM = { email: "", message: "" };
const SEND_EMAIL_URL = "/.netlify/functions/send-email";

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle");

  const isSending = status === "sending";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(SEND_EMAIL_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Falha no envio");

      setStatus("success");
      setFormData(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contato" className="section">
      <div className="container">
        <header className="section__header">
          <span className="eyebrow">Envie sua dúvida</span>
          <h2>Entre em contato</h2>
          <p>Entre em contato, estamos dispostos a tirar qualquer dúvida 😎</p>
        </header>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Digite seu e-mail"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            rows="4"
            placeholder="Qual é a sua dúvida?"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn btn--primary" disabled={isSending}>
            {isSending ? "Enviando..." : "Enviar"}
          </button>

          {status === "success" && (
            <p className="alert alert--success">
              Mensagem enviada! Confira a confirmação no seu e-mail.
            </p>
          )}
          {status === "error" && (
            <p className="alert alert--error">
              Não foi possível enviar. Tente novamente em instantes.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
