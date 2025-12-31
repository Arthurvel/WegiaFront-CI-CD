export const useConfiguracaoCampoImagemStore = defineStore('configuracaoCampoImagemStore', {
  state: () => {
    return {
      campoImage: [] as ConfiguracaoCampoImagemInterface[]
    }
  },

  getters: {
    getCampoImagem: state => state.campoImage,
    getCampoImagemLogo: state => state.campoImage.find(ci => ci.nome_campo == 'Logo')
  },

  actions: {
    async fetchCampoImagem() {
      try {
          const { data } = await ConfiguracaoCampoImagemService.listar() as { data: ConfiguracaoCampoImagemInterface[] };
          this.campoImage = data;
      } catch (e) {
          throw e;
      }
    },
  },
})
