export interface PetMedicamentoPaginacaoInterface {
  items: PetAtendimentoInterface[];
  paginaAtual: number;
  totalPaginas: number;
  totalItens: number;
  itensPorPagina: number;
}
