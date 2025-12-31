export const useConfiguracaoSelecaoParagrafoStore = defineStore('configuracaoSelecaoParagrafoStore', {
  state: () => {
    return {
      paragrafos: [] as ConfiguracaoSelecaoParagrafoInterface[]
    }
  },

  getters: {
    getParagrafos: state => state.paragrafos
  },

  actions: {
    async fetchParagrafos() {
      try {
          const { data } = await ConfiguracaoSelecaoParagrafoService.listar() as { data: ConfiguracaoSelecaoParagrafoInterface[] };
          this.paragrafos = data;
      } catch (e) {
          throw e;
      }
    },

    async fetchAtualizarParagrafo(id_paragrafo: number, body: ConfiguracaoSelecaoParagrafoAtualizarInterface) {
      try {
          await ConfiguracaoSelecaoParagrafoService.atualizar(id_paragrafo, body)
      } catch (e) {
          throw e;
      }
    },
  },
})
