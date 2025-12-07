export const useSocioStore = defineStore('socioStore', {
  state: () => {
    return {
      socios: {} as PaginacaoInterface<SocioInterface>
    }
  },

  getters: {
    getSocios: (state) => state.socios
  },

  actions: {
    async fetchSocios(params: Partial<PaginacaoDefaultParamsInterface>) {
      try {
          const { data } = await SocioService.listar(params) as { data: PaginacaoInterface<SocioInterface> };
          this.socios = data;
      } catch (e) {
          throw e;
      }
    },

    async fetchCadastrarSocio(body: SocioCadastrarInterface) {
      try {
        await SocioService.criar(body)
      } catch (e) {
          throw e;
      }
    },

    async fetchCadastrarSocioPessoa(body: SocioPessoaCadastrarInterface) {
      try {
        await SocioService.criarSocioPessoa(body)
      } catch (e) {
          throw e;
      }
    },

    async fetchAtualizarSocio(id: number, id_pessoa: number, body: Partial<SocioAtualizarInterface>) {
      try {
        await SocioService.atualizarSocioPessoa(id, id_pessoa, body)
      } catch (e) {
          throw e;
      }
    },

  },
})
