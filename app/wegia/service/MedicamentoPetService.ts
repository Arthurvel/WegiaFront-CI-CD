class MedicamentoPetService {
    protected baseRoute = '/medicamento-pet';

    async criarMedicamentoPet(body) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: body
        });
    }

    async getMedicamentoPetPorId(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`);
    }

    async listarMedicamentosPet() {
        return await useHttp(`${this.baseRoute}`);
    }

    async atualizarMedicamentoPet(body, id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Put',
            body: body
        });
    }

    async deletarMedicamentoPet(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Delete'
        });
    }

    async getMedicamentosPetComPaginacao(params: any) {
        return await useHttp(`${this.baseRoute}?${params}`, {
            method: 'Get',
        });
    }
}

export default new MedicamentoPetService();
