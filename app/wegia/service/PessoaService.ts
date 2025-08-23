import type { PessoaAtualizarSenhaInterface } from "~/interface/Pessoa/PessoaAtualizarSenhaInterface"

class PessoaService {

    protected baseRoute = '/pessoa'

    async criarPessoa(body) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: body
        });
    }

    async getMe(withParam: String = '') {
        return await useHttp(`${this.baseRoute}/logada?with=${withParam}`);
    }

    async getPessoaPorCpf(cpf: string) {
        return await useHttp(`${this.baseRoute}/${cpf}`);
    }

    async getPessoaParaFiltro() {
        return await useHttp(`${this.baseRoute}/filtro`);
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

    async atualizarPropriaSenha(body: PessoaAtualizarSenhaInterface) {
        return await useHttp(`${this.baseRoute}/senha`, {
            method: 'Put',
            body: body
        });
    }

    async atualizarSenhaDeOutraPessoa(id: number, body: PessoaAtualizarSenhaInterface) {
        return await useHttp(`${this.baseRoute}/${id}/senha`, {
            method: 'Put',
            body: body
        });
    }

    // Dependente

    async buscarDependentes(id_pessoa: number, params: string) {
        return await useHttp(`${this.baseRoute}/${id_pessoa}/dependente?${params}`);
    }

    async cadastrarDependente(id_pessoa: number, id_dependente: number, body: any) {
        return await useHttp(`${this.baseRoute}/${id_pessoa}/dependente/${id_dependente}`, {
            method: 'Post',
            body: body
        });
    }

    async deletarDependentes(id_dependente: number) {
        return await useHttp(`${this.baseRoute}/dependente/${id_dependente}`, {
            method: 'Delete'
        });
    }

}
export default new PessoaService()