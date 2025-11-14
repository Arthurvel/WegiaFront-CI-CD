import BaseService from '../Base/BaseService'

class ContribuicaoGatewayService  extends BaseService <any, any, PaginacaoDefaultParamsInterface> {

    constructor() {
        super('/contribuicao/gateway')
    }

}
export default new ContribuicaoGatewayService();
