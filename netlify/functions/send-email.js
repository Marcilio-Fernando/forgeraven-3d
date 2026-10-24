import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const buildResponse = (statusCode, message) => ({
  statusCode,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message }),
});

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return buildResponse(405, "Método não permitido.");
  }

  let payload;
  try {
    payload = JSON.parse(event.body);
  } catch {
    return buildResponse(400, "Dados inválidos.");
  }

  const { email, message } = payload;

  if (!email || !message) {
    return buildResponse(400, "Preencha e-mail e mensagem.");
  }
  if (!EMAIL_PATTERN.test(email)) {
    return buildResponse(400, "E-mail inválido.");
  }

  // Ethereal (testes) e Brevo (envio real) usam o mesmo código; só mudam as variáveis
  const port = Number(process.env.SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    // O destinatário é o e-mail digitado no formulário
    const info = await transporter.sendMail({
      from: `"ForgeRaven 3D" <${process.env.EMAIL_FROM}>`,
      to: email,
      subject: "ForgeRaven 3D - recebemos sua mensagem",
      text: [
        "Olá!",
        "",
        "Recebemos a sua mensagem e responderemos em breve.",
        "",
        `Sua mensagem: ${message}`,
        "",
        "Equipe ForgeRaven 3D",
      ].join("\n"),
    });

    // No Ethereal imprime o link para ver o e-mail; no Brevo retorna false
    console.log("Prévia:", nodemailer.getTestMessageUrl(info));

    return buildResponse(200, "E-mail enviado com sucesso.");
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return buildResponse(500, "Não foi possível enviar o e-mail.");
  }
}
