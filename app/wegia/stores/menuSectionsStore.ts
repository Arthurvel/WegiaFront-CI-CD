import { defineStore } from 'pinia';

export const useMenuSectionStore = defineStore('menuSections', {
  state: () => ({
    titulo: 'Menu' as String,
    complemento: 'Inicio' as String
  }),
  getters: {
    getTitulo: (state) => state.titulo,
    getComplemento: (state) => state.complemento,
  },
  actions: {
    setTitulo(dado: String) {
      this.titulo = dado
    },
    setComplemento(dado: String) {
      this.complemento = dado
    }
  },
});