export const useContribuicaoPagamentoStore = defineStore('contribuicaoPagamentoStore', {
  state: () => {
    return {
      contribuicaoPagamento: [] as ContribuicaoPagamentoAposCriadoInterface[]
    }
  },

  getters: {
    getContribuicaoPagamento: state => state.contribuicaoPagamento
  },

  actions: {
    async fetchPagamento(body: ContribuicaoPagamentoCadastrarInterface) {
      try {
          const { data } = await ContribuicaoPagamentoService.criar(body) as { data: ContribuicaoPagamentoAposCriadoInterface[] };
          this.contribuicaoPagamento = data
      } catch (e) {
          throw e;
      }
    }

  },
})
