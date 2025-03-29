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

    /**
     * Valida o Se a data enviada é maior que a de hoje
     * @param value - O value deve ser a string da data no padrao dd/mm/aaaa
     * @returns string - Retorna a mensagem de erro para o usuario
     */
    dataMenorQueHoje(value: string) {
        const hoje = new Date();

        const dataInformada = new Date(value?.split('/').reverse().join('-'));

        return dataInformada > hoje ? "A data não pode ser maior que hoje!" : "";
    }


    /**
     * Valida o cep por meio da cep ViaCep
     * @param cep - O cep de um endereco deve ser mandado com um padrao valido
     * @returns string - Retorna a mensagem de erro para o usuario
     */
    async cepValido(cep: string) {
        const cepStore = useCepStore()
        let erro = ""

        await cepStore.fetchEndereco(cep).then(() => {
            if(cepStore.getEndereco.erro) {
                erro =  "Cep Inválido"
            }
        }).catch(() => erro =  "Cep Inválido")

        console.log('erro => ', erro)
        return erro
    }

    validacaoRg(rg: string) {
        const rgLimpo = rg.replace(/[^0-9A-Za-z]/g, ""); 

        if(/^(\d)\1+$/.test(rgLimpo)) {
            return 'Rg Inválido';
        }
        return ''
    }

    validarPIS(pis: string): String {
        const pisLimpo = pis.replace(/\D/g, '');
        
        if (pisLimpo.length !== 11) {
            return 'PIS inválido. Deve ter 11 dígitos.';
        }
    
        const pesos = [3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

        let soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(pisLimpo.charAt(i)) * pesos[i];
        }
    
        const resto = soma % 11;
        const digitoVerificador = resto === 0 || resto === 1 ? 0 : 11 - resto;
    
        if (parseInt(pisLimpo.charAt(10)) !== digitoVerificador) {
            return 'PIS inválido. O dígito verificador está incorreto.';
        }
    
        return '';
    }

    validarCTPS(ctps: string) : String {
        const ctpsLimpo = ctps.replace(/[^0-9A-Za-z]/g, ""); 

        if(/^(\d)\1+$/.test(ctpsLimpo)) {
            return 'CTPS Inválido.';
        }

        if(ctpsLimpo.length != 11) {
            return 'CTPS Inválido. Precisa conter 11 digitos.'
        }
        return ''
    }

    validarTituloEleitor(titulo: string) : String {
        const tituloLimpo = titulo.replace(/[^0-9A-Za-z]/g, ""); 

        if(tituloLimpo.length != 12) {
            return 'Titulo Inválido. Precisa conter 12 digitos.'
        }

        return ''
    }
    

    /**
     * Valida o Formulario com um padrao de objeto enviado
     * @param array - O array de objetos deve ser mandado com um padrao valido
     * @returns boolena - Retorna true caso o envio nao tenha nenhum erro
     */
    async validate(array: { titulo: string; itens: FormularioInterface[] }[]) : boolean {
        let tudoCerto = true

        for (const a of array) {
            for (const obj of a.itens) {
                obj.erro = '';
    
                if (obj.obrigatorio && !obj.value.length) {
                    obj.erro = "Campo Obrigatório!";
                }
    
                if (obj.validacao) {
                    obj.erro = await obj.validacao(obj.value);
                }
    
                if (obj.erro.length > 0) {
                    tudoCerto = false;
                }
            }
        }
        
        if(tudoCerto) {
            console.log('parabens formulario enviado!')
        }

        return tudoCerto
    }
}

export default new ValidateForm()