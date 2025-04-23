import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";

export const cadastrarFichaMedicaPet = [
  {
    titulo: '',
    itens: [
      {
        nome: 'id_pet',
        label: 'Pet Atendido',
        type: 'select',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'castrado',
        label: 'Animal Castrado?',
        type: 'radio',
        value: '',
        erro: '',
        opcoes: [
          { value: true, label: 'Sim' },
          { value: false, label: 'Não' }
        ],
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'vermifugado',
        label: 'Vermifugado?',
        type: 'radio',
        value: '',
        erro: '',
        opcoes: [
          { value: true, label: 'Sim' },
          { value: false, label: 'Não' }
        ],
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'vacinado',
        label: 'Vacinado?',
        type: 'radio',
        value: '',
        erro: '',
        opcoes: [
          { value: true, label: 'Sim' },
          { value: false, label: 'Não' }
        ],
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'observacoes',
        label: 'Observações',
        type: 'textarea',
        value: '',
        erro: '',
        validacao: undefined,
        obrigatorio: false
      }
    ]
  }
];
