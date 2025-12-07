class Mascara {

  static aplicar(valor: string, mask: string | ((v: string) => string)) {
    if (!valor) return '';

    if (typeof mask === 'function') {
      return mask(valor);
    }

    let valorFormatado = '';
    let i = 0;

    for (const char of mask) {
      if (i >= valor.length) break;

      if (char === '#') {
        valorFormatado += valor[i];
        i++;
      } else {
        valorFormatado += char;
      }
    }

    return valorFormatado;
  }

  static cpfCnpj(valor: string) {
    const apenasNumeros = valor.replace(/\D/g, '');

    if (apenasNumeros.length <= 11) {
      return Mascara.aplicar(apenasNumeros, '###.###.###-##');
    }

    return Mascara.aplicar(apenasNumeros, '##.###.###/####-##');
  }

  static cpf(valor: string) {
    return Mascara.aplicar(valor.replace(/\D/g, ''), '###.###.###-##');
  }

  static cnpj(valor: string) {
    return Mascara.aplicar(valor.replace(/\D/g, ''), '##.###.###/####-##');
  }

  static dinheiro(valor: string, casasDecimais: number = 2) {
    if (!valor) return '';

    const numeros = valor.replace(/\D/g, '');

    if (!numeros) return '';

    const numero = Number(numeros) / Math.pow(10, casasDecimais);

    return numero.toLocaleString('pt-BR', {
      minimumFractionDigits: casasDecimais,
      maximumFractionDigits: casasDecimais
    });
  }


}

export default Mascara;