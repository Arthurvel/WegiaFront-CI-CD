import type { FichaMedicaInterface } from '~/interface/Pet/FichaMedicaPetInterface';
import type { PetPaginacaoInterface } from '~/interface/Pet/petPaginacaoInterface';
import FichaMedicaService from '~/service/FichaMedicaService';

export const useFichaMedicaStore = defineStore('fichaMedica', {
  state: () => {
    return {
      fichaMedica: {} as FichaMedicaInterface,
      listaFichasMedicas: [] as FichaMedicaInterface[],
      petPaginacao: {} as PetPaginacaoInterface,
    };
  },

  getters: {
    getFichaMedica: (state): FichaMedicaInterface => state.fichaMedica,
    getListaFichasMedicas: (state): FichaMedicaInterface[] => state.listaFichasMedicas,
    getPetPaginacao: (state): PetPaginacaoInterface => state.petPaginacao,
  },

  actions: {
    async fetchFichaMedica(id: number) {
      try {
        const { data } = await FichaMedicaService.getFichaMedicaPorId(id) as { data: FichaMedicaInterface };
        this.fichaMedica = data;
      } catch (e) {
        console.error('Erro ao buscar ficha médica:', e);
        throw e;
      }
    },

    async fetchListaFichasMedicas() {
      try {
        const { data } = await FichaMedicaService.listarFichasMedicas() as { data: FichaMedicaInterface[] };
        this.listaFichasMedicas = data;
      } catch (e) {
        console.error('Erro ao listar fichas médicas:', e);
        throw e;
      }
    },

    async fetchCriarFichaMedica(body: FichaMedicaInterface) {
      try {
        const { data } = await FichaMedicaService.criarFichaMedica(body) as { data: FichaMedicaInterface };
        this.fichaMedica = data;
      } catch (e) {
        console.error('Erro ao criar ficha médica:', e);
        throw e;
      }
    },

    async fetchAtualizarFichaMedica(body: FichaMedicaInterface, id: number) {
      try {
        const { data } = await FichaMedicaService.atualizarFichaMedica(body, id) as { data: FichaMedicaInterface };
        this.fichaMedica = data;
      } catch (e) {
        console.error('Erro ao atualizar ficha médica:', e);
        throw e;
      }
    },

    async fetchDeletarFichaMedica(id: number) {
      try {
        await FichaMedicaService.deletarFichaMedica(id);
        this.listaFichasMedicas = this.listaFichasMedicas.filter(ficha => ficha.petAtendido.id_pet !== id);
      } catch (e) {
        console.error('Erro ao deletar ficha médica:', e);
        throw e;
      }
    },

    async fetchFichasMedicasComPaginacao(params: {
      buscar?: string;
      itensPorPagina?: number;
      pagina?: number;
      ordenacao?: string;
      tipoOrdenacao?: string;
    }) {
      try {
        const queryString = new URLSearchParams(params).toString();
        const { data } = await FichaMedicaService.getFichasMedicasComPaginacao(queryString);
        return data;
      } catch (e) {
        console.error('Erro ao buscar fichas com paginação:', e);
        throw e;
      }
    },

    setFichaMedica(ficha: FichaMedicaInterface) {
      this.fichaMedica = ficha;
    },

    setListaFichasMedicas(lista: FichaMedicaInterface[]) {
      this.listaFichasMedicas = lista;
    }
  },
});
	