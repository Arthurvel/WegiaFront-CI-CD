import type { AuthLoginInterface } from "~/interface/Auth/AuthLoginInterface";

class AuthService {

    protected baseRoute = '/auth'

    async login(body: AuthLoginInterface) {
        return await useHttp(`${this.baseRoute}/login`, {
            method: 'POST',
            body: JSON.stringify(body),
        });
    }

}

export default new AuthService()