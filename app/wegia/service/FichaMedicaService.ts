class FichaMedicaService {
[x: string]: any;
    protected baseRoute = '/pet';

    async criarFichaMedica(idPet: number, body: any) {
        return await useHttp(`/pet/${idPet}/ficha-medica`, {
            method: 'Post',
            body: body
        });
    }

    async getFichaMedicaPorId(id: number) {
        return await useHttp(`${this.baseRoute}/${id}/ficha-medica`);
    }


    async atualizarFichaMedica(body, id: number) {
        return await useHttp(`${this.baseRoute}/ficha-medica/${id}`, {
            method: 'Put',
            body: body
        });
    }

}

export default new FichaMedicaService();
