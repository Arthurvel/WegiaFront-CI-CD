class PessoaService {

    protected baseRoute = '/pessoa'

    async getMe() {
        return await useHttp(`${this.baseRoute}/logada`);
    }

    async getPessoaPorCpf(cpf: string) {
        return await useHttp(`${this.baseRoute}/${cpf}`);
    }
}

export default new PessoaService()