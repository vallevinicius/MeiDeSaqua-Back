/**
 * Layout dos e-mails do MEI de Saquá, no mesmo padrão do Portal da Secretaria de Esporte e Lazer: topo com a marca,
 * as cores do site numa faixa fina, cartão branco com o texto e o rodapé com a Prefeitura e o "Desenvolvido por LAB-ISA".
 *
 * Feito para os leitores de e-mail (Gmail, Outlook, celular): tabelas, estilos inline e fontes do sistema.
 * Para mudar cor, logo ou rodapé, edite só o objeto MARCA abaixo.
 */

const SITE: string = "https://meidesaqua.saquarema.rj.gov.br";

const MARCA = {
  site: SITE,
  nome: "MEI de Saquá",
  rotuloSite: "meidesaqua.saquarema.rj.gov.br",
  logo: {
    url: "https://meidesaqua.saquarema.rj.gov.br/LogoMeideSaqua.png",
    largura: 210
  },
  topo: {
    gradiente: "",
    fundo: "#ffffff",
    alinhamento: "left",
    corTexto: "#017db9"
  },
  faixa: [
    "#e6007e",
    "#017db9",
    "#96c11f"
  ],
  cores: {
    titulo: "#0e2a3a",
    texto: "#231f20",
    texto2: "#4f5b62",
    botao: "#017db9",
    link: "#017db9",
    destaque: "#e6007e",
    nevoa: "#f0f6f9",
    linha: "#e1e8ec"
  },
  labisa: "https://meidesaqua.saquarema.rj.gov.br/Logo-Lab-ISA.png"
};

const FONTE = "font-family:Arial,Helvetica,sans-serif;";
const ENDERECO = "Rua Coronel Madureira, 77, Centro - Saquarema, RJ";

export function escaparHtml(texto: string): string {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Blocos prontos para montar o miolo do e-mail (recebem HTML; escape o que vier do usuário antes). */
export const bloco = {
  titulo: (html: string) =>
    `<h1 style="margin:0 0 20px;${FONTE}font-size:24px;line-height:30px;font-weight:bold;color:${MARCA.cores.titulo};">${html}</h1>`,
  saudacao: (nome?: string) =>
    `<p style="margin:0 0 16px;${FONTE}font-size:18px;line-height:26px;color:${MARCA.cores.titulo};">Olá${
      nome ? `, <strong>${nome}</strong>` : ""
    }!</p>`,
  paragrafo: (html: string) =>
    `<p style="margin:0 0 16px;${FONTE}font-size:16px;line-height:24px;color:${MARCA.cores.texto};">${html}</p>`,
  botao: (rotulo: string, url: string) =>
    `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px;"><tr><td style="border-radius:8px;background:${MARCA.cores.botao};">` +
    `<a href="${url}" target="_blank" style="display:inline-block;padding:14px 28px;${FONTE}font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;border-radius:8px;">${rotulo}</a>` +
    `</td></tr></table>` +
    `<p style="margin:0 0 16px;${FONTE}font-size:13px;line-height:20px;color:${MARCA.cores.texto2};">Se o botão não funcionar, copie este endereço no navegador:<br><a href="${url}" style="color:${MARCA.cores.link};word-break:break-all;">${url}</a></p>`,
  destaque: (html: string) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:8px 0 24px;"><tr>` +
    `<td style="background:${MARCA.cores.nevoa};border-left:4px solid ${MARCA.cores.destaque};border-radius:0 8px 8px 0;padding:16px 20px;${FONTE}font-size:15px;line-height:22px;color:${MARCA.cores.texto};">${html}</td></tr></table>`,
  nota: (html: string) =>
    `<p style="margin:16px 0 0;padding-top:16px;border-top:1px solid ${MARCA.cores.linha};${FONTE}font-size:13px;line-height:20px;color:${MARCA.cores.texto2};">${html}</p>`,
};

export interface ConteudoEmail {
  /** Miolo do cartão, já em HTML (use os blocos acima). */
  conteudoHtml: string;
  /** Texto que aparece ao lado do assunto na caixa de entrada. */
  previa?: string;
  /** Título da aba/janela do e-mail. */
  tituloDocumento?: string;
}

export function layoutEmail(c: ConteudoEmail): string {
  const base = MARCA.site;
  const faixa = MARCA.faixa
    .map((cor) => `<td style="height:6px;line-height:6px;font-size:0;background:${cor};">&nbsp;</td>`)
    .join("");
  const topo = MARCA.topo.gradiente
    ? `background:${MARCA.topo.fundo};background-image:linear-gradient(135deg,${MARCA.topo.gradiente});`
    : `background:${MARCA.topo.fundo};`;

  return [
    "<!DOCTYPE html>",
    '<html lang="pt-BR">',
    '<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light">',
    `<title>${escaparHtml(c.tituloDocumento || MARCA.nome)}</title>`,
    // Para textos montados direto em HTML (<h1>, <p>, <blockquote>) herdarem o visual do layout.
    `<style>.miolo h1{margin:0 0 20px;font-size:24px;line-height:30px;color:${MARCA.cores.titulo};}.miolo p{margin:0 0 16px;font-size:16px;line-height:24px;color:${MARCA.cores.texto};}.miolo a{color:${MARCA.cores.link};}.miolo blockquote{margin:0 0 16px;padding:12px 16px;border-left:4px solid ${MARCA.cores.destaque};background:${MARCA.cores.nevoa};font-style:italic;}</style>`,
    "</head>",
    `<body style="margin:0;padding:0;background:${MARCA.cores.nevoa};">`,
    c.previa ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escaparHtml(c.previa)}</div>` : "",
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${MARCA.cores.nevoa};"><tr><td align="center" style="padding:24px 12px;">`,
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">`,
    // Topo com a marca
    `<tr><td align="${MARCA.topo.alinhamento}" style="${topo}padding:24px 32px;border-radius:12px 12px 0 0;">`,
    `<a href="${base}" target="_blank"><img src="${MARCA.logo.url}" width="${MARCA.logo.largura}" alt="${escaparHtml(MARCA.nome)}" style="display:block;border:0;width:${MARCA.logo.largura}px;height:auto;${FONTE}font-size:20px;font-weight:bold;color:${MARCA.topo.corTexto};"></a>`,
    `</td></tr>`,
    `<tr><td><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${faixa}</tr></table></td></tr>`,
    // Conteúdo
    `<tr><td class="miolo" style="background:#ffffff;padding:32px;${FONTE}font-size:16px;line-height:24px;color:${MARCA.cores.texto};">`,
    c.conteudoHtml,
    `</td></tr>`,
    // Rodapé
    `<tr><td style="background:#ffffff;border-top:1px solid ${MARCA.cores.linha};padding:20px 32px;border-radius:0 0 12px 12px;">`,
    `<p style="margin:0 0 4px;${FONTE}font-size:13px;line-height:20px;font-weight:bold;color:${MARCA.cores.titulo};">${MARCA.nome} · Prefeitura de Saquarema</p>`,
    `<p style="margin:0 0 4px;${FONTE}font-size:12px;line-height:18px;color:${MARCA.cores.texto2};">${ENDERECO}</p>`,
    `<p style="margin:0;${FONTE}font-size:12px;line-height:18px;color:${MARCA.cores.texto2};"><a href="${base}" target="_blank" style="color:${MARCA.cores.link};">${MARCA.rotuloSite}</a> · Este é um e-mail automático; não precisa responder.</p>`,
    `<p style="margin:16px 0 0;text-align:center;${FONTE}font-size:11px;line-height:16px;color:${MARCA.cores.texto2};">Desenvolvido por<br>` +
      `<img src="${MARCA.labisa}" width="140" alt="LAB-ISA - Laboratório de Inovação e Sustentabilidade Aplicada" style="display:inline-block;margin-top:6px;border:0;width:140px;height:auto;${FONTE}font-size:12px;color:${MARCA.cores.titulo};"></p>`,
    `</td></tr>`,
    "</table>",
    "</td></tr></table>",
    "</body></html>",
  ].join("\n");
}

/** Envolve no layout um HTML montado à parte; documentos completos (com <html>) passam como estão. */
export function envolverNoLayout(html: string, previa?: string): string {
  return /<html[\s>]/i.test(html) ? html : layoutEmail({ conteudoHtml: html, previa });
}
