import nodemailer from "nodemailer";
import { bloco, envolverNoLayout, layoutEmail } from "./layoutEmail";

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

class EmailService {
  private transporter;

  constructor() {
    const port = Number(process.env.MAIL_PORT);
    this.transporter = nodemailer.createTransport({
      host: process.env.MAIL_HOST,
      port,
      // Porta 465 usa TLS implícito (SMTPS). 587/25 iniciam em texto puro e
      // fazem STARTTLS. Usar secure:false na 465 causa "Greeting never received".
      secure: port === 465,
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });
  }

  /**
   * Verifica a conexão/credenciais SMTP. Não lança: apenas loga, para o servidor
   * subir mesmo com o e-mail indisponível e falhar de forma visível cedo.
   */
  public async verifyConnection(): Promise<void> {
    try {
      await this.transporter.verify();
      console.log("Conexão SMTP verificada com sucesso.");
    } catch (err: any) {
      console.error(
        "SMTP indisponível - envio de e-mails vai falhar:",
        err?.message ?? err
      );
    }
  }

  public async sendConfirmationEmail(to: string, token: string): Promise<void> {
    const confirmationUrl = `https://meidesaqua.saquarema.rj.gov.br/confirmar-conta?token=${token}`;
    const message = {
      from: `"Meidesaqua" <${process.env.MAIL_USER}>`,
      to: to,
      subject: "Confirmação de Cadastro - Meidesaqua",
      html: layoutEmail({
        previa: "Confirme seu e-mail para ativar sua conta no MEI de Saquá.",
        conteudoHtml:
          bloco.titulo("Confirme seu e-mail") +
          bloco.saudacao() +
          bloco.paragrafo("Obrigado por se cadastrar no <strong>MEI de Saquá</strong>! Para ativar sua conta, confirme seu e-mail clicando no botão abaixo.") +
          bloco.botao("Ativar minha conta", confirmationUrl) +
          bloco.nota("Se você não se cadastrou no nosso site, ignore este e-mail."),
      }),
    };
    await this.transporter.sendMail(message);
  }

  public async sendPasswordResetEmail(
    to: string,
    token: string
  ): Promise<void> {
    const resetUrl = `https://meidesaqua.saquarema.rj.gov.br/redefinir-senha?token=${token}`;
    const message = {
      from: `"Meidesaqua" <${process.env.MAIL_USER}>`,
      to: to,
      subject: "Redefinição de Senha - Meidesaqua",
      html: layoutEmail({
        previa: "Crie uma nova senha para sua conta no MEI de Saquá.",
        conteudoHtml:
          bloco.titulo("Recuperação de senha") +
          bloco.saudacao() +
          bloco.paragrafo("Recebemos um pedido para redefinir a senha da sua conta no <strong>MEI de Saquá</strong>. Para criar uma nova senha, clique no botão abaixo.") +
          bloco.botao("Redefinir minha senha", resetUrl) +
          bloco.nota("Se você não solicitou esta alteração, ignore este e-mail. Sua senha continua a mesma."),
      }),
    };
    await this.transporter.sendMail(message);
  }

  public async sendEmailChangeConfirmationEmail(
    to: string,
    token: string
  ): Promise<void> {
    const confirmationUrl = `https://meidesaqua.saquarema.rj.gov.br/confirmar-novo-email?token=${token}`;
    const message = {
      from: `"Meidesaqua" <${process.env.MAIL_USER}>`,
      to: to,
      subject: "Confirmação de Alteração de E-mail - Meidesaqua",
      html: layoutEmail({
        previa: "Confirme o novo e-mail da sua conta no MEI de Saquá.",
        conteudoHtml:
          bloco.titulo("Confirmação de novo e-mail") +
          bloco.saudacao() +
          bloco.paragrafo("Recebemos um pedido para alterar o e-mail da sua conta para este endereço. Para confirmar a alteração, clique no botão abaixo.") +
          bloco.botao("Confirmar novo e-mail", confirmationUrl) +
          bloco.nota("Se você não solicitou esta alteração, ignore este e-mail para que nada seja alterado."),
      }),
    };
    await this.transporter.sendMail(message);
  }

  public async sendGenericEmail(options: EmailOptions): Promise<void> {
    const message = {
      from: `"MeideSaquá" <${process.env.MAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      html: envolverNoLayout(options.html),
    };
    await this.transporter.sendMail(message);
  }
}

export default new EmailService();
