class PessoaService {

    protected baseRoute = '/pessoa'

    async criarPessoa(body) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: body
        });
    }

    async getMe() {
        return await useHttp(`${this.baseRoute}/logada`);
    }

    async getPessoaPorCpf(cpf: string) {
        return await useHttp(`${this.baseRoute}/${cpf}`);
    }

    async putPessoa(body, id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Put',
            body: body
        });
    }

    async atualizarImagemPessoa(body, id: number) {
        return await useHttp(`${this.baseRoute}/${id}/imagem`, {
            method: 'Post',
            body: body
        });
    }

}
export default new PessoaService()