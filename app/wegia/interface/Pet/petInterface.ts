import type { PetPaginacaoInterface } from '~/interface/Pet/petPaginacaoInterface';
export interface PetInterface {
    id_pet: number;
    items: PetPaginacaoInterface[];
    nome: String;
    cor: String;
    especie: String;
    raca: String;
    sexo: String;
    dataNascimentoAproximada: String;
    dataDeAcolhimento: String;
    caracteristicas: String

}