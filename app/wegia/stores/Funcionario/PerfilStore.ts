import PerfilService from "~/service/Funcionario/PerfilService";
import type { PerfilInterface } from "~/interface/Funcionario/Perfil/PerfilInterface";
import type { PerfilPermissaoInterface } from "~/interface/Funcionario/Perfil/PerfilPermissaoInterface";
import type { PerfilPermissaoSincronizarInterface } from '@/interface/Funcionario/Perfil/PerfilPermissaoSincronizarInterface'
import type { PerfilCadastrarInterface } from '@/interface/Funcionario/Perfil/PerfilCadastrarInterface'

export const usePerfilStore = defineStore('perfil', {
    state: () => {
        return {
          perfis: [] as PerfilInterface[],
          perfilPermissao: {} as PerfilPermissaoInterface,
          modalNovoPerfil: false as Boolean
        }
    },
    getters: {
      getPerfisSelect: (state) => state.perfis.map(p => ({
        value: p.id_perfil,
        texto: p.nome
      })),
      getModalNovoPerfil: (state) => state.modalNovoPerfil
    },
    actions: {
      async fetchCadastrarPerfil(body: PerfilCadastrarInterface) {
        try {
          const {data} = await PerfilService.criar(body) as { data: PerfilInterface };
          this.perfis.push(data)
        } catch (e) {
          throw e;
        }
      },

      async fetchPerfis() {
        try {
          const {data} = await PerfilService.listar() as { data: PerfilInterface[] };
          this.perfis = data
        } catch (e) {
          throw e;
        }
      },
      async fetchPermissaoPerfil(id: number) {
        try {
          const {data} = await PerfilService.permissao(id) as { data: PerfilPermissaoInterface };
          this.perfilPermissao = data
        } catch (e) {
          throw e;
        }
      },

      async fetchSincronizarPermissao(id: number, body: PerfilPermissaoSincronizarInterface) {
        try {
          await PerfilService.sincronizarPermissao(id, body);
        } catch (e) {
          throw e;
        }
      },

      toggleModalNovoPerfil() {
        this.modalNovoPerfil = !this.modalNovoPerfil
      }

    },
  })