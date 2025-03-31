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
      async fetchPessoa(body) {
        try {
          const { data } = await PessoaService.criarPessoa(body) as { data: PessoaInterface };
          this.pessoa = data
        } catch (e) {
          console.log(e)
          throw new Error('Erro no cadastro de Pessoa');
        }
      },
      async fetchMe() {
        try {
          const { data } = await PessoaService.getMe() as { data: PessoaInterface };
          this.pessoa = data
        } catch (e) {
          console.log(e)
          throw new Error('Erro ao buscar pessoa logada');
        }
      },
      async fetchPorCpf(cpf: string) {
        try {
          const { data } = await PessoaService.getPessoaPorCpf(cpf) as { data: PessoaInterface };
          this.pessoaPorCpf = data
        } catch (e) {
          console.log(e)
          throw new Error('Erro ao buscar pessoa por cpf');
        }
      },
      async fetchAtualizarPessoa(body, id_pessoa: number) {
        try {
          const { data } = await PessoaService.putPessoa(body, id_pessoa) as { data: PessoaInterface };
          console.log(data)
        } catch (e) {
          console.log(e)
          throw new Error('Erro ao atualizar pessoa');
        }
      },
      setPessoa(pessoa: PessoaInterface) {
        this.pessoa = pessoa
      },
      setPessoaPorCpf(pessoa: PessoaInterface = {} as PessoaInterface) {
        this.pessoaPorCpf = pessoa
      }
    },
  })