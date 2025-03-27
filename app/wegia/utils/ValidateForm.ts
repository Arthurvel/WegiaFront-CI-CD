import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";

class ValidateForm {

    obrigatorio(value: string) : string {
        if(value) return ''

        return "Campo Obrigatorio!"
    }

    /**
     * Valida um CPF (formato e dígitos verificadores)
     * @param cpf - O CPF a ser validado (com ou sem máscara)
     * @returns string - Retorna vazio caso nao tenha erro e um texto caso tenha erro
     */
    cpfValidacao(cpf: string): string {
        const cpfLimpo = cpf.replace(/\D/g, '');

        if (cpfLimpo.length !== 11 || /^(\d)\1{10}$/.test(cpfLimpo)) {
            return "Cpf precisa ter 11 digitos";
        }

        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpfLimpo.charAt(i)) * (10 - i);
        }
        let restante = (soma * 10) % 11;
        if (restante === 10) restante = 0;

        if (restante !== parseInt(cpfLimpo.charAt(9))) {
            return "Cpf inválido!";
        }

        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpfLimpo.charAt(i)) * (11 - i);
        }
        restante = (soma * 10) % 11;
        if (restante === 10) restante = 0;
        
        return restante === parseInt(cpfLimpo.charAt(10)) ? "" : "CPF inválido!";
    }

    /**
     * Valida o tipo de um arquivo com base nos tipos aceitos
     * @param file - O arquivo a ser validado
     * @param tiposAceitos - String com os tipos permitidos separados por '|', ex: "png|jpg|jpeg"
     * @param obrigatorio - Boolean para saber se a imagem eh obrigatoria"
     * @returns string - Retorna vazio se válido, ou uma mensagem de erro
     */
    arquivoValidacao(file: File | null, tiposAceitos: string, obrigatorio: boolean = false): string {
        if (!file && obrigatorio) return "Nenhum arquivo selecionado.";

        if (!file && !obrigatorio) return "";

        const extensoesPermitidas = tiposAceitos.split('|').map(ext => ext.toLowerCase());
        const extensaoArquivo = file.name.split('.').pop()?.toLowerCase();

        if (!extensaoArquivo || !extensoesPermitidas.includes(extensaoArquivo)) {
            return `Tipo de arquivo inválido. Apenas arquivos: ${tiposAceitos.replace(/\|/g, ', ')} são permitidos.`;
        }

        return "";
    }

    dataMaiorQueHoje(value: string) {
        const hoje = new Date();

        const dataInformada = new Date(value?.split('/').reverse().join('-'));

        return dataInformada > hoje ? "A data não pode ser maior que hoje!" : "";
    }

    /**
     * Valida o Formulario com um padrao de objeto enviado
     * @param array - O array de objetos deve ser mandado com um padrao valido
     * @returns boolena - Retorna true caso o envio nao tenha nenhum erro
     */
    validate(array: { titulo: string; itens: FormularioInterface[] }[]) : boolean {
        let tudoCerto = true

        array.forEach(a => {
            a.itens.forEach(obj => {
                obj.erro = ''
    
                if(obj.obrigatorio && !obj.value.length) obj.erro = "Campo Obrigatorio!"
    
                if(obj.validacao) obj.erro =  obj.validacao(obj.value)
    
                if(obj.erro.length > 0) tudoCerto = false
            })
        })
        
        if(tudoCerto) {
            console.log('parabens formulario enviado!')
        }

        return tudoCerto
    }
}

export default new ValidateForm()