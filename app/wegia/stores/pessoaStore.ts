import type { PessoaInterface } from "~/interface/Pessoa/PessoaInterface"
import PessoaService from "~/service/PessoaService"

export const usePessoaStore = defineStore('pessoa', {
    state: () => {
        return {
            pessoa: {} as PessoaInterface
        }
    },
    getters: {
      getPessoa: (state) => state.pessoa,
    },
    actions: {
      async fetchMe() {
        try {
          const { data } = await PessoaService.getMe() as { data: PessoaInterface };
          this.pessoa = data
        } catch (e) {
          console.log(e)
        }
      },
      setPessoa(pessoa: PessoaInterface) {
        this.pessoa = pessoa
      }
    },
  })