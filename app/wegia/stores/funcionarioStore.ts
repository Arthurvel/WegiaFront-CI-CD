import type { FuncionarioQuadroHorarioEscalaInterface } from "~/interface/Funcionario/FuncionarioQuadroHorarioEscalaInterface";
import type { FuncionarioQuadroHorarioTipoInterface } from "~/interface/Funcionario/FuncionarioQuadroHorarioTipoInterface";
import FuncionarioService from "~/service/FuncionarioService";

export const useFuncionarioStore = defineStore('funcionario', {
    state: () => {
        return {
            quadroHorarioEscala: [] as FuncionarioQuadroHorarioEscalaInterface[],
            quadroHorarioTipo: [] as FuncionarioQuadroHorarioTipoInterface[],
            modalAberto: false
        }
    },
    getters: {
        getEscalaParaSelect: (state) => {
          return state.quadroHorarioEscala.map(s => {
              return {
                value: s.id_escala,
                texto: s.descricao
              }
          })
        },
        getHorarioTipoParaSelect: (state) => {
          return state.quadroHorarioTipo.map(s => {
              return {
                value: s.id_tipo,
                texto: s.descricao
              }
          })
        },
        getModalAberto: (state) => state.modalAberto
    },
    actions: {
      async fetchEscala() {
        try {
          const {data} = await FuncionarioService.getQuadroHorarioEscala() as { data: FuncionarioQuadroHorarioEscalaInterface[] };
          this.quadroHorarioEscala = data
        } catch (e) {
          console.log(e)
        }
      },
      async fetchHorarioTipo() {
        try {
          const {data} = await FuncionarioService.getQuadroHorarioTipo() as { data: FuncionarioQuadroHorarioTipoInterface[] };
          this.quadroHorarioTipo = data
        } catch (e) {
          console.log(e)
        }
      },
      async fetchCadastrarFuncionario(body: object) {
        try {
          const {data, status} = await FuncionarioService.cadastrarFuncionario(body) as { data: {}, status: string };
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro no cadastro do funcionário');
        }
      },
      setModalAberto() {
        this.modalAberto = !this.modalAberto
      }
    },
})