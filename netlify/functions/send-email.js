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

  // Host e porta não são segredo, então ficam no código.
  // SMTP_USER e SMTP_PASS (senha de app do Google) vêm das variáveis do Netlify.
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    // O destinatário é o e-mail digitado no formulário
    await transporter.sendMail({
      from: `"ForgeRaven 3D" <${process.env.SMTP_USER}>`,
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

    return buildResponse(200, "E-mail enviado com sucesso.");
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return buildResponse(500, "Não foi possível enviar o e-mail.");
  }
}