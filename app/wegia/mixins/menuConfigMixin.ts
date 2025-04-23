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
                    { nome: 'Cadastrar Atendido', icone: '', link: '', submenu: [] },
                    { nome: 'Informações Atendidos', icone: '', link: '', submenu: [] }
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
        nome: 'Pet', icone: 'fas fa-dog', link: '', submenu: [
            {nome: 'Cadastrar Pet', icone: 'fas fa-dog', link: '/pet/cadastrar', submenu: []},
            {nome: 'Lista Pet', icone: 'fa-regular fa-file', link: '/pet/', submenu: []}
        ] 
    },
]);