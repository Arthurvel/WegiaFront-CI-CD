import BaseService from '../Base/BaseService'

class ContribuicaoPagamentoService  extends BaseService <ContribuicaoPagamentoCadastrarInterface, any, any> {

    constructor() {
      super('/contribuicao/pagamento')
    }

}
export default new ContribuicaoPagamentoService();