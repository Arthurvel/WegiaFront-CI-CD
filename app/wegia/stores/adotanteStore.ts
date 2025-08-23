import type { AdotanteInterface } from "~/interface/Pet/AdotanteInterface";
import type { PetPaginacaoInterface } from "~/interface/Pet/PetPaginacaoInterface";
import AdotanteService from "~/service/AdotanteService";

export const useAdotanteStore = defineStore('adotante', {
    state: () => {
        return {
            adotante: {} as AdotanteInterface,
            listaAdotantes: [] as AdotanteInterface[],
            adotantePaginacao: {} as PetPaginacaoInterface,
        }
    },

    getters: {
        getAdotante: (state): AdotanteInterface => state.adotante,
        getListaAdotantes: (state): AdotanteInterface[] => state.listaAdotantes,
        getAdotantePaginacao: (state): PetPaginacaoInterface => state.adotantePaginacao,
    },

    actions: {
        async fetchAdotante(id: number) {
            try {
                const { data } = await AdotanteService.getAdotantePorId(id) as { data: AdotanteInterface };
                this.adotante = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchListaAdotantes() {
            try {
                const { data } = await AdotanteService.listarAdotantes() as { data: AdotanteInterface[] };
                this.listaAdotantes = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchCriarAdotante(body: any) {
            try {
                const { data } = await AdotanteService.criarAdotante(body) as { data: AdotanteInterface };
                this.adotante = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchAtualizarAdotante(body: any, id_adotante: number) {
            try {
                const { data } = await AdotanteService.atualizarAdotante(body, id_adotante) as { data: AdotanteInterface };
                this.adotante = data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchDeletarAdotante(id_adotante: number) {
            try {
                await AdotanteService.deletarAdotante(id_adotante);
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        async fetchAdotantes(params: {
            id_situacao: number;
            buscar?: string;
            itensPorPagina?: number;
            pagina?: number;
            ordenacao?: string;
            tipoOrdenacao?: string;
        }) {
            try {
                const queryString = new URLSearchParams(params).toString();
                const { data } = await AdotanteService.getAdotantesComPaginacao(queryString);
                this.adotantePaginacao = data;
                return data;
            } catch (e) {
                console.log(e);
                throw e;
            }
        },

        setAdotante(adotante: AdotanteInterface) {
            this.adotante = adotante;
        },

        setListaAdotantes(lista: AdotanteInterface[] = []) {
            this.listaAdotantes = lista;
        }
    },
});
