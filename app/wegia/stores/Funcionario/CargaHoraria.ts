import type { FuncionarioCargaHorariaInterface } from "~/interface/Funcionario/CargaHoraria/FuncionarioCargaHorariaInterface";
import FuncionarioService from "~/service/FuncionarioService";

export const useCargaHorariaStore = defineStore('cargaHoraria', {
    state: () => {
        return {
            cargaHoraria: {} as FuncionarioCargaHorariaInterface,
        }
    },
    getters: {
        getCargaHoraria: (state) => state.cargaHoraria,
    },
    actions: {
      async fetchCargaHoraria(id_funcionario: number) {
        try {
          const {data} = await FuncionarioService.buscarCargaHoraria(id_funcionario) as { data: FuncionarioCargaHorariaInterface };
          this.cargaHoraria = data
        } catch (e) {
          console.log(e)
        }
      },

      async fetchCadastrarCargaHoraria(body:any, id_funcionario: number) {
        try {
          const {data} = await FuncionarioService.cadastrarCargaHoraria(body, id_funcionario) as { data: FuncionarioCargaHorariaInterface };
          this.cargaHoraria = data
        } catch (e) {
          console.log(e)
        }
      },
    },
})