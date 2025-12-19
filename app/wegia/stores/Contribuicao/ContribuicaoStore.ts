export const useContribuicaoStore = defineStore('contribuicaoStore', {
  state: () => {
    return {
      contribuicoes: {} as PaginacaoInterface<ContribuicaoInterface>
    }
  },

  getters: {
      getContribuicoes: (state) => state.contribuicoes
  },

  actions: {
    async fetchContribuicao(params: Partial<SocioControleContribuicaoBuscarTodosParamsInterface>) {
      try {
          const { data } = await ContribuicaoService.listar(params) as { data: PaginacaoInterface<ContribuicaoInterface> };
          this.contribuicoes = data;
      } catch (e) {
          throw e;
      }
    }

  },
})
