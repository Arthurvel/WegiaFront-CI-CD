
export const useMaterialTransacaoStore = defineStore('materialTransacao', {
  state: () => {
    return {
      transacoes: {} as PaginacaoInterface<MaterialTransacaoInterface>,
      modalAberto: false
    }
  },

  getters: {
    getTransacoes: state => state.transacoes,
    getModalAberto: state => state.modalAberto
  },

  actions: {
      async fetchTransacao(params: Partial<MaterialTransacaoBuscarPaginadoParamsInterface>) {
          try {
              const { data } = await MaterialTransacaoService.listar(params) as { data: PaginacaoInterface<MaterialTransacaoInterface> };
              this.transacoes = data;
          } catch (e) {
              throw e;
          }
      },

      async fetchCadastrarTransacao(body: MaterialTransacaoCadastrarInterface) {
        try {
          await MaterialTransacaoService.criar(body)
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
