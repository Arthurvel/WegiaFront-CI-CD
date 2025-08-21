import BaseService from '../Base/BaseService'

class PetService  extends BaseService <FormData | any, any, any> {

    constructor() {
        super('/pet')
    }

    async atualizarComFoto(id: number, body: Partial<PetCadastrarInterface>) {
        const ehFormData = body instanceof FormData

        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'POST',
            body: ehFormData ? body : JSON.stringify(body)
        });
    }

}
export default new PetService();
