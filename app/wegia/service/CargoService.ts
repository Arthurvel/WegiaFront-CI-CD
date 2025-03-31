class CargoService {

    protected baseRoute = '/cargo'

    async getCargo() {
        return await useHttp(`${this.baseRoute}`);
    }

    async postCargo(body: object) {
        return await useHttp(`${this.baseRoute}`, {
            method: 'POST',
            body: body
        });
    }

}

export default new CargoService()