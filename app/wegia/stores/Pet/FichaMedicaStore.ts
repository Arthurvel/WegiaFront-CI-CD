import { PetCorEnum } from '@/constants/Pet/PetCorEnum'

export const useFichaMedicaStore = defineStore('fichaMedica', {
    state: () => {
        return {

        }
    },

    getters: {

    },

    actions: {

        async fetchCriarFichaMedica(id: number, body: FichaMedicaCadastrarInterface) {
            try {
                await PetService.criarFichaMedica(id, body)
            } catch (e) {
                throw e;
            }
        },

        async fetchAtualizarFichaMedica(id: number, body: Partial<FichaMedicaCadastrarInterface>) {
            try {
                await PetService.atualizarFichaMedica(id, body)
            } catch (e) {
                throw e;
            }
        },

    },
})
