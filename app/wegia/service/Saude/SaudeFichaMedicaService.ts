import BaseService from '../Base/BaseService'

class SaudeFichaMedicaService  extends BaseService <SaudeFichaMedicaCadastrarInterface, SaudeFichaMedicaAtualizarInterface, SaudeFichaMedicaBuscarTodosParamsInterface> {

    constructor() {
        super('/saude/ficha-medica')
    }

    async adicionarProntuarioHistorico(id: number) {
        return await useHttp(`${this.baseRoute}/${id}/historico`, {
            method: 'POST'
        });
    }

    // Enfermidades

    async buscarEnfermidades(id: number, params: Partial<SaudeComorbidadeBuscarTodosParamsInterface>) {
        const query = params ? `?${new URLSearchParams(params).toString()}` : '';
        return await useHttp(`${this.baseRoute}/${id}/enfermidade${query}`);
    }

    async cadastrarEnfermidade(id: number, body: SaudeComorbidadeCadastrarInterface) {
        return await useHttp(`${this.baseRoute}/${id}/enfermidade`, {
            method: 'POST',
            body: JSON.stringify(body)
        });
    }

    async atualizarComorbidade(id: number, body: SaudeComorbidadeCadastrarInterface) {
        return await useHttp(`${this.baseRoute}/enfermidade/${id}`, {
            method: 'PUT',
            body: JSON.stringify(body)
        });
    }

    // Exames

    async buscarExames(id: number, params: Partial<SaudeExameBuscarTodosParamsInterface>) {
        const query = params ? `?${new URLSearchParams(params).toString()}` : '';
        return await useHttp(`${this.baseRoute}/${id}/exame${query}`);
    }

    async cadastrarExame(id: number, body: FormData) {
        return await useHttp(`${this.baseRoute}/${id}/exame`, {
            method: 'POST',
            body: body
        });
    }

}
export default new SaudeFichaMedicaService();
