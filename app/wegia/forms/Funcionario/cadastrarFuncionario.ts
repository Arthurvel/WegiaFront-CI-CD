export const cadastrarFuncionarioCpf = [
    {
        titulo: '',
        itens: [
            {
                nome: 'cpf',
                label: "CPF",
                type: 'text',
                placeholder: "Ex. 000.000.000-00",
                mask: "###.###.###-##",
                value: '',
                erro: '',
                regex: /\D/g,
                formatarParaEnviar: [/\D/g, ''],
                formatarParaAdicionarNoForm: FormatarParaForm.formatarCpf,
                validacao: ValidateForm.cpfValidacao,
                obrigatorio: true
            }
        ]
    }
        
];

export const cadastrarFuncionario = [
    {
        titulo: 'Informações Pessoais',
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
                nome: 'sobrenome',
                label: "Sobrenome",
                type: 'text',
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
                nome: 'telefone',
                label: "Telefone",
                placeholder: 'Ex: (22) 99999-9999',
                type: 'text',
                value: '',
                erro: '',
                regex: /\D/g,
                mask: '(##) #####-####',
                validacao: ValidateForm.obrigatorio,
                formatarParaEnviar: [/\D/g, ''],
                formatarParaAdicionarNoForm: FormatarParaForm.formatarTelefone,
                obrigatorio: true
            },
            {
                nome: 'data_nascimento',
                label: "Nascimento",
                placeholder: 'DD/mm/aaaa',
                type: 'text',
                value: '',
                erro: '',
                regex: /\D/g,
                mask: '##/##/####',
                formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            }
        ]
    },
    {
        titulo: 'Documentação',
        itens: [
            {
                nome: 'registro_geral',
                label: "Numero do RG",
                type: 'text',
                placeholder: 'Ex: 22.222.222-2',
                mask: '##.###.###-#',
                regex: /\D/g, 
                formatarParaEnviar: [/\D/g, ''],
                formatarParaAdicionarNoForm: FormatarParaForm.formatarRg,
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'orgao_emissor',
                label: "Órgão Emissor",
                type: 'text',
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'data_expedicao',
                label: "Data de expedição",
                placeholder: 'DD/mm/aaaa',
                mask: '##/##/####',
                regex: /\D/g,
                type: 'text',
                value: '',
                erro: '',
                formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
                validacao: ValidateForm.dataMenorQueHoje,
                obrigatorio: true
            },
            {
                nome: 'cpf',
                label: "Número do CPF",
                placeholder: "Ex. 000.000.000-00",
                mask: "###.###.###-##",
                regex: /\D/g,
                type: 'text',
                value: '',
                erro: '',
                formatarParaEnviar: [/\D/g, ''],
                formatarParaAdicionarNoForm: FormatarParaForm.formatarCpf,
                validacao: ValidateForm.cpfValidacao,
                obrigatorio: true
            },
            {
                nome: 'data_admissao',
                label: "Data de Admissão",
                placeholder: 'DD/mm/aaaa',
                mask: '##/##/####',
                regex: /\D/g,
                type: 'text',
                value: '',
                erro: '',
                formatarParaEnviar: [/(^\d{2})\/(\d{2})\/(\d{4})$/, '$3-$2-$1'],
                validacao: ValidateForm.dataMenorQueHoje,
                obrigatorio: true
            },
            {
                nome: 'id_situacao',
                label: "Situação",
                type: 'select',
                storeOpcoes: {
                    store: useSituacaoStore,
                    action: 'fetchSituacao',
                    stateProp: 'getSituacaoParaSelect',
                    abrirModal: 'setModalAberto'
                },
                opcoes: [],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'id_cargo',
                label: "Cargo",
                type: 'select',
                storeOpcoes: {
                    store: useCargoStore,
                    action: 'fetchCargo',
                    stateProp: 'getCargoParaSelect',
                    abrirModal: 'setModalAberto'
                },
                opcoes: [],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'id_escala',
                label: "Escala",
                type: 'select',
                storeOpcoes: {
                    store: useFuncionarioStore,
                    action: 'fetchEscala',
                    stateProp: 'getEscalaParaSelect',
                    abrirModal: 'setModalAberto'
                },
                opcoes: [],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'id_tipo',
                label: "Tipo",
                type: 'select',
                storeOpcoes: {
                    store: useFuncionarioStore,
                    action: 'fetchHorarioTipo',
                    stateProp: 'getHorarioTipoParaSelect',
                    abrirModal: 'setModalAberto'
                },
                opcoes: [],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            }
        ]
    }
        
];