class PessoaService {

    protected baseRoute = '/pessoa'

    async getMe() {
        return await useHttp(`${this.baseRoute}/logada`);
    }

}

export default new PessoaService()