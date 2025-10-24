import BaseService from '../Base/BaseService'

class MaterialTransacaoService extends BaseService <any, any, any> {

    constructor() {
        super('/material/transacao')
    }

}
export default new MaterialTransacaoService();
