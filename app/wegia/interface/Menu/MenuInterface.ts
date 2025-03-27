export interface MenuInterface {
    nome: string, 
    icone: string, 
    link: string, 
    submenu?: MenuInterface[] | []
}