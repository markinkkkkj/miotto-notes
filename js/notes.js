/*
 * Dados dos links de notas/apresentações.
 * Para adicionar um novo, acrescente um objeto ao array abaixo — o markup
 * é gerado automaticamente por js/main.js.
 *
 * Campos:
 *   kind  — rótulo curto do tipo (ex: "slides", "pdf")
 *   title — título do material
 *   desc  — descrição curta
 *   url   — link de destino
 *   download — (opcional) true para baixar o arquivo em vez de abrir
 */
const NOTES = [
  {
    kind: "slides",
    title: "Empreendedorismo em TI",
    desc: "Apresentação",
    url: "https://docs.google.com/presentation/d/1QAT6ZySkgCJdmIGkOy_yiEMc_lay1GqzgaPKy0p2_kI/edit?usp=sharing",
  },
  {
    kind: "slides",
    title: "Apresentação do TCC",
    desc: "Trabalho de Conclusão de Curso",
    url: "https://docs.google.com/presentation/d/1dx_Vp2iZwtDauOQjnL74ZnWcVPqEuIFcSRfTx3RzXxs/edit?usp=sharing",
  },
  {
    kind: "pdf",
    title: "A Fronteira da IA não textual",
    desc: "Tópicos em Sistemas de Informação · download do PDF",
    url: "pdf/a-fronteira-da-ia-nao-textual.pdf",
    download: true,
  },
];
