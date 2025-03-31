import type { FormularioInterface } from "~/interface/Formulario/FormularioInterface";
import { useCargaHorariaStore } from "~/stores/Funcionario/CargaHoraria";
import FormatarString from "~/utils/FormatarString";
import { criarFormData } from '~/utils/FormDataTransform';

export const cargaHorariaForm = [
    {
        titulo: 'Carga Horária',
        itens: [
            {
                nome: 'id_escala',
                label: "Escala",
                type: 'select',
                storeOpcoes: {
                    store: useFuncionarioStore,
                    action: 'fetchEscala',
                    stateProp: 'getEscalaParaSelect'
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
                    stateProp: 'getHorarioTipoParaSelect'
                },
                opcoes: [],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'entrada1',
                label: "Primeira entrada",
                type: 'time',
                placeholder: '--:--',
                mask: "##:##",
                regex: /\D/g,
                formatarParaEnviar: [/\D:/g, ''],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true 
            },
            {
                nome: 'saida1',
                label: "Primeira saida",
                type: 'time',
                placeholder: '--:--',
                mask: "##:##",
                regex: /\D/g,
                formatarParaEnviar: [/\D:/g, ''],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true 
            },
            {
                nome: 'entrada2',
                label: "Segunda entrada",
                type: 'time',
                placeholder: '--:--',
                mask: "##:##",
                regex: /\D/g,
                formatarParaEnviar: [/\D:/g, ''],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true 
            },
            {
                nome: 'saida2',
                label: "Segunda entrada",
                type: 'time',
                placeholder: '--:--',
                mask: "##:##",
                regex: /\D/g,
                formatarParaEnviar: [/\D:/g, ''],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true 
            },
            {
                nome: 'dias_trabalhados',
                label: "Dias Trabalhados",
                type: 'checkbox',
                opcoes: [
                    {texto: "Seg", value: "seg"},
                    {texto: "Ter", value: "ter"},
                    {texto: "Qua", value: "qua"},
                    {texto: "Qui", value: "qui"},
                    {texto: "Sex", value: "sex"},
                    {texto: "Sab", value: "sab"},
                    {texto: "Dom", value: "dom"},
                    {texto: "Plantão 12/36", value: "12/36"},
                ],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
            {
                nome: 'folga',
                label: "Dias de Folga",
                type: 'checkbox',
                opcoes: [
                    {texto: "Seg", value: "seg"},
                    {texto: "Ter", value: "ter"},
                    {texto: "Qua", value: "qua"},
                    {texto: "Qui", value: "qui"},
                    {texto: "Sex", value: "sex"},
                    {texto: "Sab", value: "sab"},
                    {texto: "Dom", value: "dom"},
                    {texto: "Alternados", value: "Alternados"},
                ],
                value: '',
                erro: '',
                validacao: ValidateForm.obrigatorio,
                obrigatorio: true
            },
        ]
    }
        
];

export const enviarCargaHoraria = async (formulario: { titulo: string; itens: FormularioInterface[] }[], id_funcionario: number) => {

    const cargaHorariaStore = useCargaHorariaStore()
    const alertStore = useAlertStore()
    const validacao = await ValidateForm.validate(formulario)

    if(!validacao) return
    
    const formData = criarFormData(formulario)
    const json = formDataParaJson(formData);

    json.total = "00:00"
    json.carga_horaria = "00:00"

    await cargaHorariaStore.fetchCadastrarCargaHoraria(json, id_funcionario).then(() => {
        alertStore.mostrarAlerta('success', 'Documentação atualizada com sucesso')
    }).catch(e => {
        console.log(e)
        alertStore.mostrarAlerta('error', 'Erro ao atualizar!')
    })
}