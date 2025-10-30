export const menuConfigMixin = ref([
    {
        nome: 'Inicio', icone: 'fas fa-home', link: '/', submenu: [],
    },
    {
        nome: 'Pessoas',
        icone: 'far fa-address-book',
        link: '',
        permissao: [Permissao.CRIAR_FUNCIONARIO, Permissao.VISUALIZAR_FUNCIONARIO, Permissao.CRIAR_ATENDIDO, Permissao.VISUALIZAR_ATENDIDO],
        submenu: [
            { nome: 'Funcionários', icone: 'fa fa-briefcase', link: '', permissao: [Permissao.CRIAR_FUNCIONARIO, Permissao.VISUALIZAR_FUNCIONARIO], submenu:
                [
                    { nome: 'Cadastrar Funcionário', icone: '', link: '/funcionario/cadastrar', submenu: [], permissao: Permissao.CRIAR_FUNCIONARIO },
                    { nome: 'Informações Funcionários', icone: '', link: '/funcionario', submenu: [], permissao: Permissao.VISUALIZAR_FUNCIONARIO }
                ]
            },
            { nome: 'Atendidos', icone: 'fa fa-user', link: '', permissao: [Permissao.CRIAR_ATENDIDO, Permissao.VISUALIZAR_ATENDIDO], submenu:
                [
                    { nome: 'Cadastrar Atendido', icone: 'fa fa-address-book', link: '/atendido/cadastrar', submenu: [], permissao: Permissao.CRIAR_ATENDIDO },
                    { nome: 'Informações Atendidos', icone: 'far fa-address-card', link: '/atendido', submenu: [], permissao: Permissao.VISUALIZAR_ATENDIDO }
                ]
            }
        ],
    },
    {
        nome: 'Pet', icone: 'fa-solid fa-paw', link: '', permissao: [Permissao.CRIAR_MEDICAMENTO, Permissao.VISUALIZAR_MEDICAMENTO, Permissao.CRIAR_PET, Permissao.VISUALIZAR_PET], submenu: [
            { nome: 'Cadastrar Pet', icone: 'fa-solid fa-paw', link: '/pet/cadastrar', submenu: [], permissao: Permissao.CRIAR_PET },
            { nome: 'Informações Pet', icone: 'fa-regular fa-file', link: '/pet/', submenu: [], permissao: Permissao.VISUALIZAR_PET },
            {
                nome: 'Medicamentos Pets',
                icone: 'fa-solid fa-pump-medical',
                link: '',
                permissao: [Permissao.CRIAR_MEDICAMENTO, Permissao.VISUALIZAR_MEDICAMENTO],
                submenu: [
                    { nome: 'Cadastrar Medicamentos', icone: '', link: '/pet/cadastrar/medicamento', submenu: [], permissao: Permissao.CRIAR_MEDICAMENTO },
                    { nome: 'Informações Medicamentos', icone: '', link: '/pet/medicamento', submenu: [], permissao: Permissao.VISUALIZAR_MEDICAMENTO }
                ]
            }
        ]
    },
    {
        nome: 'Material e Patrimônio',
        icone: 'fa-solid fa-copy',
        link: '',
        permissao: '',
        submenu: [
            { nome: 'Entrada', icone: 'fas fa-circle-arrow-down', link: '', submenu: [
                { nome: 'Cadastrar Entrada', icone: '', link: '/material/entrada/cadastrar', submenu: [], permissao: '' },
                { nome: 'Lista de Entrada', icone: '', link: '/material/entrada', submenu: [], permissao: '' }
            ], permissao: '' },
            { nome: 'Saida', icone: 'fas fa-circle-arrow-up', link: '', submenu: [
                { nome: 'Cadastrar Saida', icone: '', link: '/material/saida/cadastrar', submenu: [], permissao: '' },
                { nome: 'Lista de Saida', icone: '', link: '/material/saida', submenu: [], permissao: '' }
            ], permissao: '' },
            { nome: 'Estoque', icone: 'fa-solid fa-boxes', link: '', submenu: [
                { nome: 'Produtos', icone: '', link: '', submenu: [
                    { nome: 'Lista de Produtos', icone: 'fas fa-boxes-stacked', link: '/material/produto', submenu: [], permissao: '' },
                    { nome: 'Lista de Unidades', icone: 'fas fa-ruler-combined', link: '/material/unidade', submenu: [], permissao: '' },
                    { nome: 'Lista de Categorias', icone: 'fas fa-tags', link: '/material/categoria', submenu: [], permissao: '' },
                    { nome: 'Lista de Tipos', icone: 'fas fa-layer-group', link: '/material/tipo', submenu: [], permissao: '' },
                    { nome: 'Lista de Origem e Saida', icone: 'fas fa-right-left', link: '/material/origem-saida', submenu: [], permissao: '' },
                ], permissao: '' },
                { nome: 'Almoxarifado', icone: 'fas fa-warehouse', link: '/material/almoxarifado', submenu: [], permissao: '' },
                { nome: 'Gerar Relatório', icone: 'fa fa-clipboard', link: '/material/relatorio', submenu: [], permissao: '' }
            ], permissao: '' }
        ]
    },
    {
        nome: 'Memorando',
        icone: 'fa-solid fa-file-lines',
        link: '',
        permissao: [Permissao.CRIAR_MEMORANDO, Permissao.VISUALIZAR_MEMORANDO, Permissao.VISUALIZAR_MEMORANDO],
        submenu: [
            { nome: 'Cadastrar Memorando', icone: '', link: '/memorando/cadastrar', submenu: [], permissao: Permissao.CRIAR_MEMORANDO },
            { nome: 'Entrada de Memorando', icone: '', link: '/memorando', submenu: [], permissao: Permissao.VISUALIZAR_MEMORANDO },
            { nome: 'Despacho de Memorando', icone: '', link: '/memorando/despacho', submenu: [], permissao: Permissao.VISUALIZAR_MEMORANDO }
        ]
    },
    {
        nome: 'Saúde',
        icone: 'fa-solid fa-heart-pulse',
        link: '',
        submenu: [
            {  nome: 'Paciente', icone: 'fa-solid fa-user-injured', link: '', permissao: [Permissao.CRIAR_FICHA_MEDICA, Permissao.VISUALIZAR_FICHA_MEDICA], submenu:
                [
                    {nome: 'Cadastrar Ficha Médica', icone: '', link: '/saude/cadastrar/ficha-medica', permissao: Permissao.CRIAR_FICHA_MEDICA },
                    {nome: 'Fichas Médica', icone: '', link: '/saude/ficha-medica', permissao: Permissao.VISUALIZAR_FICHA_MEDICA }
                ]
            }
        ]
    },
    {
        nome: 'Configuração',
        icone: 'fa-solid fa-gear',
        link: '',
        submenu: [
            {  nome: 'Permissoes', icone: 'fa-solid fa-user-shield', link: '/configuracao/permissao', permissao: Permissao.VISUALIZAR_PERMISSAO }
        ]
    }
]);

