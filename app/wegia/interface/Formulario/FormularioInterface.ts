import type { Store } from "pinia"

export interface FormularioInterface {
    nome: string
    label?: string
    placeholder?: string
    opcoes?: Opcoes[]
    storeOpcoes?: StoreOpcoes
    type?: string
    mask?: string
    regex?: RegExp
    value: string | Array<any>
    erro: string
    blur?: Function
    validacao?: Function
    formatarParaAdicionarNoForm?: Function
    formatarParaEnviar?: Array<string | RegExp>
    obrigatorio?: boolean
    max?: number
    desabilitado?: boolean
}

interface Opcoes {
    value: string,
    icon?: string,
    texto?: string
}

export interface StoreOpcoes {
    store: Store<any, any, any, any>,
    action?: string
    stateProp?: string
    abrirModal?: string
}