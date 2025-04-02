import type { FuncionarioDependentePaginacaoInterface } from "~/interface/Funcionario/Dependente/FuncionarioDependentePaginacaoInterface";
import type { FuncionarioDependenteParentescoInterface } from "~/interface/Funcionario/Dependente/FuncionarioDependenteParentescoInterface";
import FuncionarioService from "~/service/FuncionarioService";

export const useDependenteStore = defineStore('dependente', {
    state: () => {
        return {
            dependentes: {} as FuncionarioDependentePaginacaoInterface,
            tiposDependentes: [] as FuncionarioDependenteParentescoInterface[],
            modal: false,
            modalTipo: false
        }
    },
    getters: {
        getDependentes: (state) => state.dependentes,
        getTipoDependentesParaSelect: (state) => state.tiposDependentes.map(t => {
            return {
              value: t.id_parentesco,
              texto: t.descricao
            }
        }),
        getModal: (state) => state.modal,
        getModalTipo: (state) => state.modalTipo,
    },
    actions: {
      async fetchDependentes(id_funcionario: number, params = {}) {
        try {
          const queryString = new URLSearchParams(params).toString();

          const {data} = await FuncionarioService.buscarDependentes(id_funcionario, queryString) as { data: FuncionarioDependentePaginacaoInterface };
          this.dependentes = data
        } catch (e) {
          console.log(e)
          throw e;
        }
      },

      async fetchCadastrarDependentes(body: any) {
        try {
          const {data} = await FuncionarioService.cadastrarDependentes(body) as { data: FuncionarioDependenteParentescoInterface[] };
          this.tiposDependentes = data
          return data
        } catch (e) {
          console.log(e)
          throw e;
        }
      },

      async fetchDeletarDependente(id_dependente: number) {
        try {
          const {data} = await FuncionarioService.deletarDependentes(id_dependente) as { data: Boolean };
          return data
        } catch (e) {
          console.log(e)
          throw e;
        }
      },

      async fetchTiposDependentes() {
        try {
          const {data} = await FuncionarioService.buscarTiposDependentes() as { data: FuncionarioDependenteParentescoInterface[] };
          this.tiposDependentes = data
        } catch (e) {
          console.log(e)
          throw e;
        }
      },

      async fetchCadastrarTipoDependentes(body: {descricao: string}) {
        try {
          const {data} = await FuncionarioService.cadastrarTiposDependentes(body) as { data: FuncionarioDependenteParentescoInterface };
          this.tiposDependentes.push(data)
        } catch (e) {
          console.log(e)
          throw e;
        }
      },

      setModal() {
        this.modal = !this.modal
      },
      
      setModalTipoDependente() {
        this.modalTipo = !this.modalTipo
      }
    },
})