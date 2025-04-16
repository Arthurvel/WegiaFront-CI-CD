<template>
    <section class="pet">
        
        <ListaDeDados 
            titulo="Pets"
            class="lista-de-pet"
        >
            <div class="filtros">
                
                <InputSelect 
                    v-model="situacao"
                    :opcoes="situacoes"
                    @select-change="buscarPets"
                />

                <div class="filtro-busca">
                    <InputText 
                        v-model="buscar"
                        placeholder="Search" 
                    />
                    <Butao texto="Filtrar" @click-botao="buscarPets" />
                </div>
            </div>

            <Loading v-if="isLoading" />

            <Tabela
                v-else
                :cabecalhos="[
                    {nome: 'Nome', chave: 'nome'},
                    {nome: 'Espécie', chave: 'especie'},
                    {nome: 'Raça', chave: 'raca'}
                ]"
                :linhas="pets"
                :orderBy="orderBy"
                :tipoOrderBy="tipoOrderBy"
                @atualizar-orderBy="atualizarOrderBy"
                @click-linha="navegarParaPet"
            />

            <div class="paginacao">
                <p>{{ paginacaoTexto }}</p>

                <div class="paginador">
                    <Paginador 
                        :paginaAtual="paginaAtual"
                        :ultimaPagina="ultimaPagina"
                        @atualizar-pagina="atualizarPaginaAtual"
                    />
                </div>

                <div class="select-itens">
                    <InputSelect 
                        @select-change="buscarPets"
                        v-model="itensPorPagina"
                        :opcoes="[
                            {texto: '10', value: 10},
                            {texto: '25', value: 25},
                            {texto: '50', value: 50},
                            {texto: '100', value: 100},
                        ]"
                    />
                    <span>Itens Por Página</span>
                </div>
            </div>
        </ListaDeDados>

    </section>
</template>

<script setup lang="ts">

import type { PetInterface } from '~/interface/Pet/petInterface';


const router = useRouter();
const menuSectionStore = useMenuSectionStore()
const petStore = usePetStore()
const situacaoStore = useSituacaoStore()

const itensPorPagina = ref(10)
const situacao = ref(1)
const paginaAtual = ref(1)
const ultimaPagina = ref(1)
const totalItens = ref(0)
const buscar = ref('')
const orderBy = ref('')
const tipoOrderBy = ref('')
const isLoading = ref(true)

const situacoes = computed(() => situacaoStore.getSituacaoParaSelect)

const pets = computed(() => {
    const p = petStore.getPetPaginacao

    if (!p?.items?.length || isLoading.value) return []

    return p.items.map(pet => ({
        id_pet: pet.id_pet,
        nome: pet.nome,
        especie: pet.especie,
        raca: pet.raca
    }))
})

menuSectionStore.setTitulo("Pets")
menuSectionStore.setComplemento("Gerencie seus pets cadastrados")

onMounted(async () => {
    await buscarPets()
    await situacaoStore.fetchSituacao()
})

const atualizarPaginadorCompleto = (p: PetInterface) => {
    paginaAtual.value = p.paginaAtual
    itensPorPagina.value = p.itensPorPagina
    ultimaPagina.value = p.totalPaginas
    totalItens.value = p.totalItens
}

const buscarPets = async () => {
    isLoading.value = true

    await petStore.fetchPets({
        id_situacao: situacao.value,
        buscar: buscar.value,
        itensPorPagina: itensPorPagina.value,
        pagina: paginaAtual.value,
        ordenacao: orderBy.value,
        tipoOrdenacao: tipoOrderBy.value
    }).then(response => {
        const p = petStore.getPetPaginacao
        atualizarPaginadorCompleto(p)
    })

    isLoading.value = false
}

const paginacaoTexto = computed(() => {
    const total = totalItens.value || 0
    const inicio = (paginaAtual.value - 1) * itensPorPagina.value + 1
    const fim = Math.min(paginaAtual.value * itensPorPagina.value, total)
    return `Showing ${inicio} to ${fim} of ${total} entries`
})

const atualizarOrderBy = async (value : {orderBy: string, tipoOrderBy: string}) => {
    orderBy.value = value.orderBy
    tipoOrderBy.value = value.tipoOrderBy
    await buscarPets()
}

const atualizarPaginaAtual = async (novaPagina: number) => {
    if (novaPagina !== paginaAtual.value) {
        paginaAtual.value = novaPagina
        await buscarPets()
    }
}

const navegarParaPet = (value : {id_pet: number}) => {
    const pet = petStore.getPetPaginacao.items.find(p => p.id_pet === value.id_pet)

    if (pet) {
        petStore.setPet(pet)
    }
    router.push(`/pet/${value.id_pet}`)
}

</script>

<style scoped lang="scss">

.pet {
    padding: 48px;

    .lista-de-pet {

        .filtros {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;

            .filtro-busca {
                align-items: center;
                display: flex;
                gap: 8px;

                button {
                    width: 90px;
                    height: 48px;
                }
            }

            .input {
                margin-bottom: 0px;
            }

            .input-select {
                margin-bottom: 0px;
            }

            input {
                width: 25%;
            }
        }

        .paginacao {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            margin-top: 24px;

            .paginador {
                margin: 0 auto;
            }

            .select-itens {
                justify-self: end;
            }
        }
    }
}

</style>