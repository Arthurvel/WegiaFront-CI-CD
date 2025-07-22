class FichaMedicaService {
    protected baseRoute = '/ficha-medica';

    async criarFichaMedica(body) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: body
        });
    }

    async getFichaMedicaPorId(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`);
    }

    async listarFichasMedicas() {
        return await useHttp(`${this.baseRoute}`);
    }

    async atualizarFichaMedica(body, id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Put',
            body: body
        });
    }

    async deletarFichaMedica(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Delete'
        });
    }

    async getFichasMedicasComPaginacao(params: any) {
        return await useHttp(`${this.baseRoute}?${params}`, {
            method: 'Get',
        });
    }
}

export default new FichaMedicaService();
