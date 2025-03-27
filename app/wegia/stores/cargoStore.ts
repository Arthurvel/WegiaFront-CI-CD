import type { CargoInterface } from "~/interface/Cargo/CargoInterface";
import CargoService from "~/service/CargoService";

export const useCargoStore = defineStore('cargo', {
    state: () => {
        return {
            cargo: [] as CargoInterface[],
            modalAberto: false
        }
    },
    getters: {
        getCargo: (state) => state.cargo,
        getCargoParaSelect: (state) => {
          return state.cargo.map(s => {
              return {
                value: s.id_cargo,
                texto: s.cargo
              }
          })
        },
        getModalAberto: (state) => state.modalAberto
    },
    actions: {
      async fetchCargo() {
        try {
          const {data} = await CargoService.getCargo() as { data: CargoInterface[] };
          this.cargo = data
        } catch (e) {
          console.log(e)
        }
      },
      async fetchCadastrarCargo(body: object) {
        try {
          const {data} = await CargoService.postCargo(body) as { data: CargoInterface };
          console.log(data)
          this.cargo.push(data)
        } catch (e) {
          console.log(e)
        }
      },
      setModalAberto() {
        this.modalAberto = !this.modalAberto
      }
    },
  })