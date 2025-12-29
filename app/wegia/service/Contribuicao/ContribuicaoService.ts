import BaseService from '../Base/BaseService'

class ContribuicaoService  extends BaseService <any, any, SocioControleContribuicaoBuscarTodosParamsInterface> {

    constructor() {
      super('/contribuicao')
    }

    buscarSegundaVia(cpfCnpj: string) {
      return useHttp(`${this.baseRoute}/segunda-via/socio/${cpfCnpj}`);
    }

}
export default new ContribuicaoService();
