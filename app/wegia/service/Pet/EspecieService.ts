import BaseService from '../Base/BaseService'

class EspecieService  extends BaseService <EspecieInterface | any, any, any> {

    constructor() {
        super('/pet/especie')
    }

}
export default new EspecieService();
