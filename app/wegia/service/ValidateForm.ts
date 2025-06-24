export const ValidateForm = {
    obrigatorio: (valor: string) => {
        if (!valor || valor.trim() === '') {
            return 'Campo obrigatório';
        }
        return '';
    },

    cpf: (valor: string) => {
        valor = valor.replace(/\D/g, '');
        
        if (valor.length !== 11) {
            return 'CPF inválido';
        }

        let soma = 0;
        let resto;

        if (/^(\d)\1+$/.test(valor)) {
            return 'CPF inválido';
        }

        for (let i = 1; i <= 9; i++) {
            soma += parseInt(valor.substring(i - 1, i)) * (11 - i);
        }
        resto = (soma * 10) % 11;

        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(valor.substring(9, 10))) {
            return 'CPF inválido';
        }

        soma = 0;
        for (let i = 1; i <= 10; i++) {
            soma += parseInt(valor.substring(i - 1, i)) * (12 - i);
        }
        resto = (soma * 10) % 11;

        if ((resto === 10) || (resto === 11)) resto = 0;
        if (resto !== parseInt(valor.substring(10, 11))) {
            return 'CPF inválido';
        }

        return '';
    }
}
