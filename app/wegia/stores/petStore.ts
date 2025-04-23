import type { PetInterface } from "~/interface/Pet/petInterface";
import type { PetPaginacaoInterface } from "~/interface/Pet/petPaginacaoInterface";
import PetService from "~/service/PetService";

export const usePetStore = defineStore('pet', {
    state: () => {
        return {
            pet: {} as PetInterface,
            listaPets: [] as PetInterface[],
            petPaginacao: {} as PetPaginacaoInterface,
        }
    },

    getters: {
        getPet: (state): PetInterface => state.pet,
        getListaPets: (state): PetInterface[] => state.listaPets,
        getPetPaginacao: (state): PetPaginacaoInterface => state.petPaginacao,
    },

    actions: {
        async fetchPet(id: number) {
            try {
                const { data } = await PetService.getPetPorId(id) as { data: PetInterface };
                this.pet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchListaPets() {
            try {
                const { data } = await PetService.listarPets() as { data: PetInterface[] };
                this.listaPets = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchCriarPet(body: any) {
            try {
                const { data } = await PetService.criarPet(body) as { data: PetInterface };
                this.pet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchAtualizarPet(body: any, id_pet: number) {
            try {
                const { data } = await PetService.atualizarPet(body, id_pet) as { data: PetInterface };
                this.pet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchDeletarPet(id_pet: number) {
            try {
                await PetService.deletarPet(id_pet);
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchPets(params: {
            id_situacao: number;
            buscar?: string;
            itensPorPagina?: number;
            pagina?: number;
            ordenacao?: string;
            tipoOrdenacao?: string;
        }) {
            try {
                const queryString = new URLSearchParams(params).toString();
                const { data } = await PetService.getPetComPaginacao(queryString);
                this.petPaginacao = data;
                return data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },
        
        setPet(pet: PetInterface) {
            this.pet = pet;
        },

        setListaPets(lista: PetInterface[] = []) {
            this.listaPets = lista;
        }
    },
})
