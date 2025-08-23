export default defineNuxtRouteMiddleware((to, from) => {
    const pessoaStore = usePessoaStore();

    if (process.client) {
        const authCookie = buscarTokenCookie()

        if (!authCookie?.value) {
            if(to.path !== '/login') {
                return navigateTo('/login');
            }
        } else {
            if(pessoaStore.getPessoa) {
                pessoaStore.fetchMe('funcionario.perfil.permissoes,avisos')
            }

            if (to.path === '/login') {
                return navigateTo('/');
            }
        }
    }
});