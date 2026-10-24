import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RECIPIENT = "sandro.ramos@prof.unipar.br";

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
    await transporter.sendMail({
      from: `"ForgeRaven 3D" <${process.env.SMTP_USER}>`,
      to: RECIPIENT,
      replyTo: email,
      subject: "Novo contato pelo site ForgeRaven 3D",
      text: [
        "Você recebeu uma nova mensagem pelo formulário do site.",
        "",
        `E-mail de quem escreveu: ${email}`,
        "",
        `Mensagem: ${message}`,
      ].join("\n"),
    });

    return buildResponse(200, "E-mail enviado com sucesso.");
  } catch (error) {
    console.error("Erro ao enviar e-mail:", error);
    return buildResponse(500, "Não foi possível enviar o e-mail.");
  }
}