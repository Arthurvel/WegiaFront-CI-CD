export const menuConfigMixin = ref([
    {
        nome: 'Inicio', icone: 'fas fa-home', link: '', submenu: []
    },
    {
        nome: 'Pessoas',
        icone: 'far fa-address-book',
        link: '',
        submenu: [
            { nome: 'Funcionários', icone: 'fa fa-briefcase', link: '', submenu:
                [
                    { nome: 'Cadastrar Funcionário', icone: '', link: '/funcionario/cadastrar', submenu: [] },
                    { nome: 'Informações Funcionários', icone: '', link: '/funcionario', submenu: [] }
                ]
            },
            { nome: 'Atendidos', icone: 'fa fa-user', link: '', submenu:
                [
                    { nome: 'Cadastrar Atendido', icone: 'fa fa-address-book', link: '/atendido/cadastrar', submenu: [] },
                    { nome: 'Informações Atendidos', icone: 'far fa-address-card', link: '/atendido', submenu: [] }
                ]
            },
            { nome: 'Ocorrências', icone: 'fa fa-address-book', link: '', submenu:
                [
                    { nome: 'Cadastrar Ocorrências', icone: '', link: '', submenu: [] },
                    { nome: 'Ocorrências Ativas', icone: '', link: '', submenu: [] }
                ]
            }
        ],
    },
    {
        nome: 'Pet', icone: 'fa-solid fa-paw', link: '', submenu: [
            { nome: 'Cadastrar Pet', icone: 'fa-solid fa-paw', link: '/pet/cadastrar', submenu: [] },
            { nome: 'Informações Pet', icone: 'fa-regular fa-file', link: '/pet/', submenu: [] },
            {
                nome: 'Saúde Pets',
                icone: 'fa-solid fa-truck-medical',
                link: '',
                submenu: [
                    { nome: 'Cadastrar Ficha Médica', icone: '', link: '/pet/cadastrar/ficha', submenu: [] },
                    { nome: 'Informações Pet', icone: '', link: '/pet/lista/ficha', submenu: [] }
                ]
            },
            {
                nome: 'Medicamentos Pets',
                icone: 'fa-solid fa-pump-medical',
                link: '',
                submenu: [
                    { nome: 'Cadastrar Medicamentos', icone: '', link: '/pet/cadastrar/medicamento', submenu: [] },
                    { nome: 'Informações Medicamentos', icone: '', link: '/pet/lista/medicamento', submenu: [] }
                ]
            },
            {
                nome: 'Adotantes',
                icone: 'fa-solid fa-person',
                link: '',
                submenu: [
                    { nome: 'Cadastrar Adotantes', icone: '', link: '/pet/cadastrar/adotante'},
                    { nome: 'Listar Adotantes', icone: '', link: '/pet/lista/adotantes'}
                ]
            }
        ]
    },
    {
        nome: 'Memorando',
        icone: 'fa-solid fa-file-lines',
        link: '',
        submenu: [
            { nome: 'Cadastrar Memorando', icone: '', link: '/memorando/cadastrar', submenu: [] },
            { nome: 'Entrada de Memorando', icone: '', link: '/memorando', submenu: [] },
            { nome: 'Despacho de Memorando', icone: '', link: '/memorando/despacho', submenu: [] }
        ]
    },
    {
        nome: 'Configuração',
        icone: 'fa-solid fa-gear',
        link: '',
        submenu: [
            {  nome: 'Permissoes', icone: 'fa-solid fa-user-shield', link: '/configuracao/permissao' }
        ]
    }
]);
