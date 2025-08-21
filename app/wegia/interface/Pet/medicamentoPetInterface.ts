import type { PetPaginacaoInterface } from '~/interface/Pet/PetPaginacaoInterface';

export interface MedicamentoPetInterface {
    petAtendido: PetPaginacaoInterface;
    nome: string;
    aplicacao: string;
    observacoes: string;
  }