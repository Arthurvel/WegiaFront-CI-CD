import type { PessoaInterface } from "~/interface/Pessoa/PessoaInterface"
import PessoaService from "~/service/PessoaService"

export const usePessoaStore = defineStore('pessoa', {
    state: () => {
        return {
            pessoa: {} as PessoaInterface,
            pessoaPorCpf: {} as PessoaInterface
        }
    },
    getters: {
      getPessoa: (state) => state.pessoa,
      getPessoaPorCpf: (state) => state.pessoaPorCpf,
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
      async fetchPorCpf(cpf: string) {
        try {
          const { data } = await PessoaService.getPessoaPorCpf(cpf) as { data: PessoaInterface };
          this.pessoaPorCpf = data
        } catch (e) {
          console.log(e)
        }
      },
      async fetchAtualizarPessoa(body, id_pessoa: number) {
        try {
          const { data } = await PessoaService.putPessoa(body, id_pessoa)
          console.log(data)
        } catch (e) {
          console.log(e)
        }
      },
      setPessoa(pessoa: PessoaInterface) {
        this.pessoa = pessoa
      }
    },
  })