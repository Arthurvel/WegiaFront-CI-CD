import BaseService from '../Base/BaseService'

class SocioService  extends BaseService <SocioCadastrarInterface, any, PaginacaoDefaultParamsInterface> {

    constructor() {
        super('/socio')
    }

    async atualizarSocioPessoa(id: number, id_pessoa: number, body: Partial<SocioAtualizarInterface>) {
        return await useHttp(`/socio/${id}/pessoa/${id_pessoa}`, {
          method: 'PUT',
          body: JSON.stringify(body)
      });
    }

    criarSocioPessoa(body: SocioPessoaCadastrarInterface) {

        return useHttp(`${this.baseRoute}/pessoa`, {
            method: 'POST',
            body: JSON.stringify(body)
        });
    }

}
export default new SocioService();
