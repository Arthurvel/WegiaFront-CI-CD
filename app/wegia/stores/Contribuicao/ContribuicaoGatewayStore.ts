export const useContribuicaoGatewayStore = defineStore('contribuicaoGatewayStore', {
  state: () => {
    return {
      gateways: {} as PaginacaoInterface<ContribuicaoGatewayInterface>
    }
  },

  getters: {
    getGateways: (state) => state.gateways
  },

  actions: {
    async fetchGateways(params: Partial<PaginacaoDefaultParamsInterface>) {
      try {
          const { data } = await ContribuicaoGatewayService.listar(params) as { data: PaginacaoInterface<ContribuicaoGatewayInterface> };
          this.gateways = data;
      } catch (e) {
          throw e;
      }
    },

    async fetchCadastrarGateways(body: ContribuicaoGatewayCadastrarInterface) {
      try {
        await ContribuicaoGatewayService.criar(body)
      } catch (e) {
          throw e;
      }
    },

    async fetchAtualizarGateways(id: number, body: Partial<ContribuicaoGatewayCadastrarInterface>) {
      try {
        await ContribuicaoGatewayService.atualizar(id, body)
      } catch (e) {
          throw e;
      }
    },

  },
})
