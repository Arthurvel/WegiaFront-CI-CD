import type { PetPaginacaoInterface } from '~/interface/Pet/PetPaginacaoInterface';

export interface FichaMedicaInterface {
    petAtendido: PetPaginacaoInterface;
    animalCastrado: boolean;
    vermifugado: boolean;
    vacinado: boolean;
    observacoes: string;
  }