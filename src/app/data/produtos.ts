export interface Produto {
  id: number;
  nome: string;
  descricao: string;
}

export const PRODUTOS: Produto[] = [
  {
    id: 1,
    nome: 'Laranja',
    descricao: 'Rica em vitamina C, fortalece o sistema imunológico, contém antioxidantes e ajuda na saúde do coração.'
  },
  {
    id: 2,
    nome: 'Banana',
    descricao: 'Fonte de potássio, ajuda na saúde muscular, previne cãibras e fornece energia rápida.'
  },
  {
    id: 3,
    nome: 'Maçã',
    descricao: 'Rica em fibras, ajuda no controle do colesterol e melhora o funcionamento do intestino.'
  },
  {
    id: 4,
    nome: 'Abacaxi',
    descricao: 'Ajuda na digestão, rico em vitamina C e possui propriedades anti-inflamatórias.'
  },
  {
    id: 5,
    nome: 'Manga',
    descricao: 'Rica em vitaminas A e C, fortalece a imunidade e melhora a saúde da pele.'
  },
  {
    id: 6,
    nome: 'Uva',
    descricao: 'Possui antioxidantes que combatem o envelhecimento e melhoram a circulação sanguínea.'
  },
  {
    id: 7,
    nome: 'Morango',
    descricao: 'Baixo em calorias, rico em vitamina C e ajuda na saúde do coração.'
  }
];