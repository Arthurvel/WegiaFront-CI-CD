import type { PetInterface } from "./petInterface";

export interface PetPaginacaoInterface {
    items: PetInterface[];
    paginaAtual: number;
    totalPaginas: number;
    totalItens: number;
    itensPorPagina: number;
}
