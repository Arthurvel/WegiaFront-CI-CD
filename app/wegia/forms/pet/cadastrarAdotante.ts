import { ValidateForm } from '~/service/validateForm'
import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";

export const cadastrarAdotante= [
    {
        titulo: '',
        itens: [
            {
                nome: 'CPF',
                label: "CPF",
                type: 'text',
                value: '',
                erro: '',
                placeholder: 'Digite o CPF',
                regex: /\D/g,
                mask: '###.###.###-##',
                formatarParaEnviar: [/(^\d{3})\.(\d{3})\.(\d{3})\-(\d{2})$/, '$1$2$3$4'],
                validacao: ValidateForm.cpf,
                obrigatorio: true
            }
        ]
    }
];
