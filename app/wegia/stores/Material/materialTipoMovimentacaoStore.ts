
export const useMaterialTipoMovimentacaoStore = defineStore('materialTipoMovimentacao', {
  state: () => {
    return {
      tipoParaFiltros: [] as MaterialTipoMovimentacaoInterface[],
      tipoDeMovimentacaoFiltros: '' as 's' | 'e',
      modalAberto: false
    }
  },

  getters: {
    getTipoMovimentacaoParaFiltrosParaSelect: (state) => state.tipoParaFiltros.map(m => ({
      texto: m.nome,
      value: m.id_tipo_movimentacao
    })),
    getTipoDeMovimentacaoFiltros: (state) => state.tipoDeMovimentacaoFiltros,
    getModalAberto: state => state.modalAberto
  },

  actions: {
      async fetchTipoMovimentacaoParaFiltros(params: Partial<MaterialTipoMovimentacaoParaFiltrosParamsInterface>) {
          try {
              const { data } = await MaterialTipoMovimentacaoService.buscarTipoMovimentacaoParaFiltro(params) as { data: MaterialTipoMovimentacaoInterface[] };
              this.tipoParaFiltros = data;
          } catch (e) {
              throw e;
          }
      },

      async fetchCadastrarTipoMovimentacao(body: TipoMovimentacaoCadastrarInterface) {
        try {
          await MaterialTipoMovimentacaoService.criar(body)
        } catch (e) {
          throw e;
        }
      },


      // existeCategoria(descricao: string) {
      //   return this.categoriasParaFiltros.find((categoria) => categoria.descricao.toLowerCase() === descricao.toLowerCase())
      // },

      setAbrirModal() {
        this.modalAberto = !this.modalAberto
      },

      setTipoDeMovimentacaoFiltros(tipo: 'e' | 's') {
        this.tipoDeMovimentacaoFiltros = tipo
      }

  },
})
