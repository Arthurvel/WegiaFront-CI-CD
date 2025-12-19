import BaseService from '../Base/BaseService'

class ContribuicaoService  extends BaseService <any, any, SocioControleContribuicaoBuscarTodosParamsInterface> {

    constructor() {
      super('/contribuicao')
    }

}
export default new ContribuicaoService();
