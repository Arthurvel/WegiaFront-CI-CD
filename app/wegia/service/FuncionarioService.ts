class FuncionarioService {

    protected baseRoute = '/funcionario'

    async getQuadroHorarioEscala() {
        return await useHttp(`${this.baseRoute}/quadro-horario/escala`);
    }

    async getQuadroHorarioTipo() {
        return await useHttp(`${this.baseRoute}/quadro-horario/tipo`);
    }

    async cadastrarFuncionario(body: object) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: JSON.stringify(body)
        });
    }


}

export default new FuncionarioService()