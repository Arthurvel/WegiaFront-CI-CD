<template>
    <div class="atendido-id">
        <InputFileComVisualizacao v-model="imagemForm.value" :mimeType="imagemForm.mimeType" :erro="imagemForm.erro" >
            <template #embaixoImagem>
                <Butao texto="Atualizar" class="botao-atualizar-imagem" @click-botao="salvarImagem"/>
            </template>
        </InputFileComVisualizacao>

        <div class="formularios">
            <Loading v-if="isLoading" class="loading" />
            <Abas :tabs="abas" v-model="abaAberta" v-else >
                <template #informacoes-pessoais>
                    <FormsPessoaInformacoesPessoais :pessoa="atendido.pessoa" v-if="atendido.pessoa" />
                </template>

                <template #endereco>
                    <FormsPessoaEndereco :pessoa="atendido.pessoa" v-if="atendido.pessoa" />
                </template>

                <template #documentacao>
                    <FormsPessoaDocumentacao :pessoa="atendido.pessoa" v-if="atendido.pessoa" />
                </template>

                <template #arquivos>
                    <TabelaFuncionarioArquivos
                        :id_funcionario="id_atendido"
                    />
                </template>

                <template #dependentes>
                    <TabelaPessoaDependente :pessoa="atendido.pessoa" :id_funcionario="id_atendido" />
                </template>

                <template #ocorrencias>
                    <TabelaAtendidoOcorrencia :atendido="atendido"  />
                </template>
            </Abas>
        </div>
    </div>
</template>

<script setup lang="ts">

const router = useRouter();
const menuSectionStore = useMenuSectionStore()
const pessoaStore = usePessoaStore()
const alertStore = useAlertStore()

const atendidoStore = useAtendidoStore()

const id_atendido: number = Number(router.currentRoute.value.params.id);
const atendido = computed(() => atendidoStore.getAtendido)


menuSectionStore.setTitulo("Perfil")
menuSectionStore.setComplemento("Páginas / Perfil")

const abas = ref([
    'Informações Pessoais', 'Endereço', 'Documentação',
    'Arquivos', 'Dependentes', 'Ocorrências'
])
const abaAberta = ref('informacoes-pessoais')

const imagemForm = ref({
    value: null,
    erro: '',
    mimeType: 'png|jpg|jpeg'
})

const salvarImagem = async () => {
    imagemForm.value.erro = ValidateForm.arquivoValidacao(imagemForm.value.value, imagemForm.value.mimeType, true)

    if(imagemForm.value.erro != "" || imagemForm.value.value == null) return

    const formData = new FormData()
    formData.append('imagem', imagemForm.value.value)

    if(!atendido.value.pessoa) return

    await pessoaStore.fetchAtualizarImagemPessoa(formData, atendido.value.pessoa.id_pessoa).then(() => {
        alertStore.mostrarAlerta('success', 'Foto de perfil atualizada com sucesso')
    }).catch(() => {
        alertStore.mostrarAlerta('success', 'Erro ao atualizar a foto de perfil')
    })
}

const isLoading = ref(true)

onMounted(async () => {
    const id: number = Number(router.currentRoute.value.params.id);

    await atendidoStore.fetchBuscarAtendidoId(id, 'pessoa')

    const pessoaLocal = atendidoStore.getAtendido.pessoa
    if(pessoaLocal) {
        imagemForm.value.value = pessoaLocal.imagem
    }
    isLoading.value = false
})

</script>

<style scoped lang="scss">

.atendido-id {
    display: flex;
    flex-direction: column;
    gap: 24px;

    @include lg {
        flex-direction: row;
        padding: 48px;
    }

    .input-file-com-visualizacao {
        width: 100%;
        @include lg {
            width: 250px;
        }
    }

    .botao-atualizar-imagem {
        background-color: $color-octonary;
        transition: 0.5s;

        &:hover {
            background-color: $color-tenth;
            color: $color-black;
        }
    }

    .formularios {
        width: 100%;

        .loading {
            height: 100%;
        }

        .outros,
        .remuneracao {
            background-color: $color-white;
            border-bottom-right-radius: 24px;
            border-bottom-left-radius: 24px;
        }

        .remuneracao {
            h2 {
                color: $color-octonary;
                font-weight: 500;
                margin-bottom: 16px;
                padding-left: 16px;
                padding-top: 16px;
            }

            p {
                padding-left: 16px;
            }
        }
    }
}

</style>