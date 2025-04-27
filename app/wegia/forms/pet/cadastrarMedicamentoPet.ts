import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";

export const cadastrarMedicamentoPet = [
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
        nome: 'nome',
        label: 'Nome do Medicamento',
        type: 'text',
        value: '',
        erro: '',
        validacao: ValidateForm.obrigatorio,
        obrigatorio: true
      },
      {
        nome: 'aplicacao',
        label: 'Aplicação',
        type: 'text',
        value: '',
        erro: '',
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
