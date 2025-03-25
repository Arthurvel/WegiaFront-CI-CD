import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";

export const criarFormData = (formulario: { titulo: string; itens: FormularioInterface[] }[]): FormData => {
    const formData = new FormData();

    formulario.forEach(secao => {
        secao.itens.forEach(campo => {
            if (!campo.nome) return; 

            let valor = campo.value;

            if (campo.formatarParaEnviar && typeof valor === "string") {
                const [campo1, campo2] = campo.formatarParaEnviar
                console.log(campo1)
                valor = valor.replace(campo1, campo2);
            }

            if (valor instanceof File) {
                formData.append(campo.nome, valor, valor.name); 
            } else {
                formData.append(campo.nome, valor);
            }
        });
    });

    return formData;
};

export const preencherFormulario = (dadosApi: any, formulario: { titulo: string; itens: FormularioInterface[] }[]) => {

    formulario.forEach(section => {
        section.itens.forEach(item => {
            if (dadosApi[item.nome]) {
                let valor = dadosApi[item.nome]
                if(item.formatarParaAdicionarNoForm) {
                    valor = item.formatarParaAdicionarNoForm(valor)
                }
                item.value = valor;
            }
        });
    });
}

export const formDataParaJson = (formData: FormData) => {
    const obj = {};
    
    formData.forEach((value, key) => {
        obj[key] = value;
    });
    
    return obj; 
}

export const limparCampos = (formulario: { titulo: string; itens: FormularioInterface[] }[]) => {
    formulario.forEach(section => {
        section.itens.forEach(item => {
            item.value = ''; 
            item.erro = '';  

        });
    });
}
