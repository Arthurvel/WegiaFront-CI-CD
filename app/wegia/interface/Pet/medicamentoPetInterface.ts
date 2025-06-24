import type { PetPaginacaoInterface } from '~/interface/Pet/petPaginacaoInterface';

export interface MedicamentoPetInterface {
    petAtendido: PetPaginacaoInterface;
    nome: string;
    aplicacao: string;
    observacoes: string;
  }