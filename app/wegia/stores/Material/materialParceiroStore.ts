export const useMaterialParceiroStore = defineStore('materialParceiro', {
  state: () => {
    return {
      ParceiroParaFiltros: [] as MaterialParceiroInterface[],
      modalAberto: false
    }
  },

  getters: {
    getParceiroParaFiltrosParaSelect: (state) => state.ParceiroParaFiltros.map(m => ({
      texto: m.nome,
      value: m.id_parceiro
    })),
    getModalAberto: state => state.modalAberto
  },

  actions: {
      async fetchParceiroParaFiltros() {
          try {
              const { data } = await MaterialParceiroService.buscarParceiroParaFiltro() as { data: MaterialParceiroInterface[] };
              this.ParceiroParaFiltros = data;
          } catch (e) {
              throw e;
          }
      },

      async fetchCadastrarParceiro(body: MaterialParceiroCadastrarInterface) {
        try {
          await MaterialParceiroService.criar(body)
        } catch (e) {
          throw e;
        }
      },


      // existeCategoria(descricao: string) {
      //   return this.categoriasParaFiltros.find((categoria) => categoria.descricao.toLowerCase() === descricao.toLowerCase())
      // },

      setAbrirModal() {
        this.modalAberto = !this.modalAberto
      }

  },
})
