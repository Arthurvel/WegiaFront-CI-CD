//import { PetInterface } from "~/interface/Pet/petInterface";
import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";

export const cadastrarPet = [
    {
        titulo: '',
        itens: [
            {
                nome: 'nome',
                label: "Nome",
                type: 'text',
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'cor',
                label: "Cor",
                type: 'select',
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'especie',
                label: "Espécie",
                type: 'select',
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'raca',
                label: "Raça",
                type: 'select',
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'sexo',
                label: "Sexo",
                type: 'radio',
                value: '',
                erro: '',
                opcoes: [
                    { value: 'M', icon: 'fas fa-mars' },
                    { value: 'F', icon: 'fas fa-venus' }
                ],
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'dataNascimentoAproximada',
                label: "Nascimento (aproximado)",
                placeholder: 'DD/mm/aaaa',
                type: 'text',
                value: '',
                erro: '',
                regex: /\D/g,
                mask: '##/##/####',
                formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'dataDeAcolhimento',
                label: "Data de Acolhimento",
                placeholder: 'DD/mm/aaaa',
                type: 'text',
                value: '',
                erro: '',
                regex: /\D/g,
                mask: '##/##/####',
                formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
                validacao: ValidateForm.dataMenorQueHoje,
                obrigatorio: true
            },
            {
                nome: 'caracteristicas',
                label: "Características",
                type: 'textarea',
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: false
            }
        ]
    }
];
