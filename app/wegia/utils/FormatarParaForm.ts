class FormatarParaForm {
    formatarCpf(cpf: string): string {
        const cpfLimpo = cpf.replace(/\D/g, '');
    
        if (cpfLimpo.length !== 11) {
            return cpf;
        }
    
        return cpfLimpo.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
    }

    formatarRg(rg: string): string {
        const rgLimpo = rg.replace(/\D/g, '');
    
        if (rgLimpo.length !== 9) {
            return rg;
        }
    
        return rgLimpo.replace(/(\d{2})(\d{3})(\d{3})(\d{1})/, '$1.$2.$3-$4');
    }

    formatarTelefone(telefone: string): string {
        const telefoneLimpo = telefone.replace(/\D/g, '');
    
        if (telefoneLimpo.length !== 11) {
            return telefone;
        }
    
        return telefoneLimpo.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    }
    
}

export default new FormatarParaForm()