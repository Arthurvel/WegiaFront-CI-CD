class PetService {
    protected baseRoute = '/pet'

    async criarPet(body) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'Post',
            body: body
        });
    }

    async getPetPorId(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`);
    }

    async listarPets() {
        return await useHttp(`${this.baseRoute}`);
    }

    async atualizarPet(body, id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Put',
            body: body
        });
    }

    async deletarPet(id: number) {
        return await useHttp(`${this.baseRoute}/${id}`, {
            method: 'Delete'
        });
    }

    async getPetComPaginacao(params: any) {
        return await useHttp(`${this.baseRoute}?${params}`, {
            method: 'Get',
        });
    }
    
}
export default new PetService();
