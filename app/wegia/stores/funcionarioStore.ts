import type { FuncionarioInterface } from "~/interface/Funcionario/FuncionarioInterface";
import type { FuncionarioPaginacaoInterface } from "~/interface/Funcionario/FuncionarioPaginacaoInterface";
import type { FuncionarioQuadroHorarioEscalaInterface } from "~/interface/Funcionario/FuncionarioQuadroHorarioEscalaInterface";
import type { FuncionarioQuadroHorarioTipoInterface } from "~/interface/Funcionario/FuncionarioQuadroHorarioTipoInterface";
import type { FuncionarioListaInfoInterface } from "~/interface/Funcionario/FuncionarioListaInfoInterface";
import FuncionarioService from "~/service/FuncionarioService";
import type { FuncionarioOutrasInfosPaginacaoInterface } from "~/interface/Funcionario/FuncionarioOutrasInfosPaginacaoInterface";
import type { FuncionarioOutrasInfosInterface } from "~/interface/Funcionario/FuncionarioOutrasInfosInterface";

export const useFuncionarioStore = defineStore('funcionario', {
    state: () => {
        return {
            funcionariosPaginacao: {} as FuncionarioPaginacaoInterface,
            funcionario: {} as FuncionarioInterface,
            quadroHorarioEscala: [] as FuncionarioQuadroHorarioEscalaInterface[],
            quadroHorarioTipo: [] as FuncionarioQuadroHorarioTipoInterface[],
            listaInfo: [] as FuncionarioListaInfoInterface[],
            outrasInfosPaginacao: {} as FuncionarioOutrasInfosPaginacaoInterface,
            outrasInfos: {} as FuncionarioOutrasInfosInterface,
            modalAberto: false,
            modalOutraInfos: false,
            modalOutraListaInfos: false
        }
    },
    getters: {
        getFuncionarioPaginacao: (state) => state.funcionariosPaginacao,
        getFuncionario: (state) => state.funcionario,
        getListaInfos: (state) => state.listaInfo,
        getOutrasInfosPaginacao: (state) => state.outrasInfosPaginacao,
        getOutrasInfos: (state) => state.outrasInfos,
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
        getModalAberto: (state) => state.modalAberto,
        getModalOutrasInfosAberto: (state) => state.modalOutraInfos,
        getModalOutraListaInfos: (state) => state.modalOutraListaInfos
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
      async fetchFuncionarios(params = {}) {
        try {
          const queryString = new URLSearchParams(params).toString();

          const {data} = await FuncionarioService.buscarFuncionarios(queryString) as {data: FuncionarioPaginacaoInterface };
          this.funcionariosPaginacao = data
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os funcionário');
        }
      },
      async fetchFuncionario(id: number) {
        try {
          const {data} = await FuncionarioService.buscarFuncionario(id) as {data: FuncionarioInterface };
          console.log(data)
          this.funcionario = data
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os funcionário');
        }
      },
      async fetchAtualizarFuncionario(body: JSON, id_funcionario: number) {
        try {
          const {data} = await FuncionarioService.atualizarFuncionario(body, id_funcionario) as {data: FuncionarioInterface };
          this.funcionario = data
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os funcionário');
        }
      },

      async fetchFuncionarioOutrasInfos(params = {}, id_funcionario: number) {
        try {
          const queryString = new URLSearchParams(params).toString();

          const {data} = await FuncionarioService.buscarOutrasInformacoes(queryString, id_funcionario) as {data: FuncionarioOutrasInfosPaginacaoInterface };
          this.outrasInfosPaginacao = data
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os funcionário');
        }
      },
      async fetchCadastrarFuncionarioOutrasInfos(id_funcionario: number, id_funcionario_lista_info: number, body: { dado: string}) {
        try {
          const {data} = await FuncionarioService
            .cadastrarOutrasInformacoes(id_funcionario, id_funcionario_lista_info, body) as {data: FuncionarioOutrasInfosInterface };
        
          this.outrasInfos = data
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os funcionário');
        }
      },
      async fetchDeletarOutrasInfos(id_outra_info: number) {
        try {
          const data = await FuncionarioService
            .deletarOutraInfo(id_outra_info) as {data: boolean };
        
          return data
        } catch (e) {
          console.log("error => ", e)
          return false
        }
      },

      async fetchFuncionarioOutraListaInfos() {
        try {
          const {data} = await FuncionarioService.buscarListaInfos() as {data: FuncionarioListaInfoInterface[] };

          this.listaInfo = data
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os Lista infos');
        }
      },
      async fetchCadastrarFuncionarioOutraListaInfos(body: {descricao: String}) {
        try {
          const {data} = await FuncionarioService.cadastrarListaInfos(body) as {data: FuncionarioListaInfoInterface };

          this.listaInfo.push(data)
        } catch (e) {
          console.log("error => ", e)
          throw new Error('Erro ao buscar os Lista infos');
        }
      },

      setFuncionario(funcionario: FuncionarioInterface) {
        this.funcionario = funcionario
      },
      setModalAberto() {
        this.modalAberto = !this.modalAberto
      },
      setModalOutrasInfosAberto() {
        this.modalOutraInfos = !this.modalOutraInfos
      },
      setModalOutrasListaInfosAberto() {
        this.modalOutraListaInfos = !this.modalOutraListaInfos
      }
    },
})