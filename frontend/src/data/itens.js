export const itens = [
  { id: 1,  nome: "Garrafa térmica azul", categoria: "Garrafas e copos", local: "Biblioteca", data: "2026-12-03", status: "achado", foto: "", descricao: "Garrafa de inox azul-marinho, 500 ml, com um adesivo de planeta na tampa.", retirada: "Portaria do ICEA" },
  { id: 2,  nome: "Carteirinha de estudante", categoria: "Documentos", local: "Bloco A", data: "2026-12-03", status: "achado", foto: "", descricao: "Carteirinha da UFOP encontrada no corredor do 2º andar. Nome: Mariana.", retirada: "Secretaria do ICEA" },
  { id: 3,  nome: "Fone de ouvido sem fio", categoria: "Eletrônicos", local: "Laboratório", data: "2026-12-02", status: "perdido", foto: "", descricao: "Fone preto com estojo de carregar. Esquecido depois da aula de Redes.", retirada: "Falar com quem cadastrou" },
  { id: 4,  nome: "Molho de chaves", categoria: "Chaves", local: "Estacionamento", data: "2026-12-02", status: "achado", foto: "", descricao: "Três chaves com chaveiro de abridor de garrafa.", retirada: "Portaria do ICEA" },
  { id: 5,  nome: "Moletom cinza", categoria: "Roupas", local: "Bloco B", data: "2026-12-01", status: "achado", foto: "", descricao: "Moletom cinza com capuz, tamanho M, sem estampa.", retirada: "Portaria do ICEA" },
  { id: 6,  nome: "Calculadora científica", categoria: "Eletrônicos", local: "Bloco B", data: "2026-11-30", status: "devolvido", foto: "", descricao: "Calculadora científica com capa preta.", retirada: "Já devolvida ao dono" },
  { id: 7,  nome: "Caderno de Cálculo", categoria: "Material escolar", local: "Cantina", data: "2026-11-29", status: "perdido", foto: "", descricao: "Caderno espiral com anotações de Cálculo II. Tem o nome Pedro na capa.", retirada: "Falar com quem cadastrou" },
  { id: 8,  nome: "Guarda-chuva preto", categoria: "Outros", local: "Entrada", data: "2026-11-28", status: "devolvido", foto: "", descricao: "Guarda-chuva preto automático, cabo de madeira.", retirada: "Já devolvido ao dono" },
  { id: 9,  nome: "Óculos de grau", categoria: "Outros", local: "Biblioteca", data: "2026-11-27", status: "achado", foto: "", descricao: "Óculos de armação preta, dentro de um estojo vermelho.", retirada: "Biblioteca" },
  { id: 10, nome: "Carregador de notebook", categoria: "Eletrônicos", local: "Laboratório", data: "2026-11-26", status: "achado", foto: "", descricao: "Carregador de 65 W com ponta USB-C.", retirada: "Portaria do ICEA" },
  { id: 11, nome: "Mochila preta", categoria: "Bolsas e mochilas", local: "Cantina", data: "2026-11-25", status: "devolvido", foto: "", descricao: "Mochila preta com chaveiro de pelúcia.", retirada: "Já devolvida ao dono" },
  { id: 12, nome: "Estojo rosa", categoria: "Material escolar", local: "Bloco A", data: "2026-11-24", status: "achado", foto: "", descricao: "Estojo de tecido com canetas e uma régua.", retirada: "Secretaria do ICEA" },
];

export const nomesStatus = { achado: "Achado", perdido: "Perdido", devolvido: "Devolvido" };

export function formatarData(d) {
  const [ano, mes, dia] = d.split("-");
  return `${dia}/${mes}/${ano}`;
}
