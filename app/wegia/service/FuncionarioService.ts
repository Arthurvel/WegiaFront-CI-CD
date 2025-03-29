class FuncionarioService {

    protected baseRoute = '/funcionario'

    async cadastrarFuncionario(body: object) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: JSON.stringify(body)
        });
    }

    async buscarFuncionarios(queryString = {}) {
        return await useHttp(`${this.baseRoute}?${queryString}`);
    }

    async buscarFuncionario(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`);
    }

    async atualizarFuncionario(body: JSON, id_funcionario:number) {
        return await useHttp(`${this.baseRoute}/${id_funcionario}`, { 
            method: 'Put',
            body: body
        });
    }

    async getQuadroHorarioEscala() {
        return await useHttp(`${this.baseRoute}/quadro-horario/escala`);
    }

    async getQuadroHorarioTipo() {
        return await useHttp(`${this.baseRoute}/quadro-horario/tipo`);
    }

    async buscarOutrasInformacoes(params = {}, id_funcionario: number) {
        return await useHttp(`${this.baseRoute}/${id_funcionario}/outra-info?${params}`);
    }

    async cadastrarOutrasInformacoes(id_funcionario:number, id_funcionario_lista_info: number, body: {dado: string}) {
        return await useHttp(`${this.baseRoute}/${id_funcionario}/outra-info/${id_funcionario_lista_info}`, {
            method: 'Post',
            body: body
        });
    }

    async deletarOutraInfo(id: number) {
        return await useHttp(`${this.baseRoute}/outra-info/${id}`, {
            method: 'Delete'
        })
    }

    async buscarListaInfos() {
        return await useHttp(`${this.baseRoute}/lista-info`);
    }

    async cadastrarListaInfos(body: {descricao: String}) {
        return await useHttp(`${this.baseRoute}/lista-info`, {
            method: 'Post',
            body: body
        });
    }

    // Remuneracao

    async buscarRemuneracao(id_funcionario: number, params = {}) {
        return await useHttp(`${this.baseRoute}/${id_funcionario}/remuneracao?${params}`);
    }

    async cadastrarRemuneracao(body) {
        return await useHttp(`${this.baseRoute}/remuneracao`, {
            method: 'Post',
            body: body
        });
    }

    async deletarRemuneracao(id_remuneracao: number) {
        return await useHttp(`${this.baseRoute}/remuneracao/${id_remuneracao}`, {
            method: 'Delete'
        });
    }

    async buscarTipoRemuneracao() {
        return await useHttp(`${this.baseRoute}/remuneracao/tipo`)
    }

    async cadastrarTipoRemuneracao(body: {descricao: string}) {
        return await useHttp(`${this.baseRoute}/remuneracao/tipo`, {
            method: 'Post',
            body: body
        })
    }

    // Documentos

    async buscarDocumentos(id_funcionario: number, params = {}) {
        return await useHttp(`${this.baseRoute}/${id_funcionario}/documento?${params}`)
    }

    async cadastrarTipoDocumentos(body: {arquivo: File, id_docfuncional: number}, id_funcionario: number) {
        return await useHttp(`${this.baseRoute}/${id_funcionario}/documento`, {
            method: 'Post',
            body: body,
            headers: {
                'Content-type': 'multipart/form-data'
            }
        })
    }

    async buscarTipoDocumentos () {
        return await useHttp(`${this.baseRoute}/documento/tipo`)
    }
}

export default new FuncionarioService()