import type { MedicamentoPetInterface } from "~/interface/Pet/MedicamentoPetInterface";
import type { PetPaginacaoInterface } from "~/interface/Pet/petPaginacaoInterface";
import MedicamentoPetService from "~/service/MedicamentoPetService";

export const useMedicamentoPetStore = defineStore('medicamentoPet', {
    state: () => {
        return {
            medicamentoPet: {} as MedicamentoPetInterface,
            listaMedicamentosPet: [] as MedicamentoPetInterface[],
            medicamentoPetPaginacao: {} as PetPaginacaoInterface,
        }
    },

    getters: {
        getMedicamentoPet: (state): MedicamentoPetInterface => state.medicamentoPet,
        getListaMedicamentosPet: (state): MedicamentoPetInterface[] => state.listaMedicamentosPet,
        getMedicamentoPetPaginacao: (state): PetPaginacaoInterface => state.medicamentoPetPaginacao,
    },

    actions: {
        async fetchMedicamentoPet(id: number) {
            try {
                const { data } = await MedicamentoPetService.getMedicamentoPetPorId(id) as { data: MedicamentoPetInterface };
                this.medicamentoPet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchListaMedicamentosPet() {
            try {
                const { data } = await MedicamentoPetService.listarMedicamentosPet() as { data: MedicamentoPetInterface[] };
                this.listaMedicamentosPet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchCriarMedicamentoPet(body: any) {
            try {
                const { data } = await MedicamentoPetService.criarMedicamentoPet(body) as { data: MedicamentoPetInterface };
                this.medicamentoPet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchAtualizarMedicamentoPet(body: any, id_medicamento: number) {
            try {
                const { data } = await MedicamentoPetService.atualizarMedicamentoPet(body, id_medicamento) as { data: MedicamentoPetInterface };
                this.medicamentoPet = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchDeletarMedicamentoPet(id_medicamento: number) {
            try {
                await MedicamentoPetService.deletarMedicamentoPet(id_medicamento);
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchMedicamentosPet(params: {
            id_situacao: number;
            buscar?: string;
            itensPorPagina?: number;
            pagina?: number;
            ordenacao?: string;
            tipoOrdenacao?: string;
        }) {
            try {
                const queryString = new URLSearchParams(params).toString();
                const { data } = await MedicamentoPetService.getMedicamentosPetComPaginacao(queryString);
                this.medicamentoPetPaginacao = data;
                return data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        setMedicamentoPet(medicamentoPet: MedicamentoPetInterface) {
            this.medicamentoPet = medicamentoPet;
        },

        setListaMedicamentosPet(lista: MedicamentoPetInterface[] = []) {
            this.listaMedicamentosPet = lista;
        }
    },
});
