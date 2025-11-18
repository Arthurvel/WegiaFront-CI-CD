export const useContribuicaoGatewayStore = defineStore('contribuicaoGatewayStore', {
  state: () => {
    return {
      gateways: {} as PaginacaoInterface<ContribuicaoGatewayInterface>,
      gatewaysFiltros: [] as ContribuicaoGatewayInterface[]
    }
  },

  getters: {
    getGateways: (state) => state.gateways,
    getGatewaysFiltros: (state) => state.gatewaysFiltros.map((g) => {
      return  {
        value: g.id,
        texto: g.plataforma
      }
    })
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

    async fetchGatewaysFiltro() {
      try {
          const { data } = await ContribuicaoGatewayService.filtro() as { data: ContribuicaoGatewayInterface[] };
          this.gatewaysFiltros = data;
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
