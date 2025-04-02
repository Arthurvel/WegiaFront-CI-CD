const verificarPrefixoBase64 = (extensao: string) => {
    switch (extensao.toLowerCase()) {
        case 'pdf':
            return 'data:application/pdf;base64,';
        case 'png':
            return 'data:image/png;base64,';
        case 'jpeg':
        case 'jpg':
            return 'data:image/jpeg;base64,';
        case 'gif':
            return 'data:image/gif;base64,';
        case 'bmp':
            return 'data:image/bmp;base64,';
        case 'webp':
            return 'data:image/webp;base64,';
        case 'tiff':
            return 'data:image/tiff;base64,';
        default:
            return null;
    }
};

export const baixarImagem = (blob: string, extensao: string, nome_arquivo: string) => {
    const url = verificarPrefixoBase64(extensao)

    const link = document.createElement("a");
    link.href = url + blob;
    link.download = nome_arquivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

export const base64ParaArquivo = (base64: string, nome: string) => {
    const byteCharacters = atob(base64);
    const bytes = [];


    for (let offset = 0; offset < byteCharacters.length; offset++) {
        bytes.push(byteCharacters.charCodeAt(offset));
    }

    const blob = new Blob([new Uint8Array(bytes)]);

    const file = new File([blob], nome);
    
    return file;
}