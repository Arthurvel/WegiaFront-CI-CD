import type { PetInterface } from "~/interface/Pet/PetInterface";
import PetService from "~/service/PetService";

export const usePetStore = defineStore('pet', {
    state: () => {
        return {
            pet: {} as PetInterface,
            listaPets: [] as PetInterface[],
        }
    },
    getters: {
        getPet: (state) => state.pet,
        getListaPets: (state) => state.listaPets,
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
        async fetchCriarPet(body) {
            try {
                const { data } = await PetService.criarPet(body) as { data: PetInterface };
                this.pet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },
        async fetchAtualizarPet(body, id_pet: number) {
            try {
                const { data } = await PetService.atualizarPet(body, id_pet) as { data: PetInterface };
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
        setPet(pet: PetInterface) {
            this.pet = pet;
        },
        setListaPets(lista: PetInterface[] = []) {
            this.listaPets = lista;
        }
    },
})
