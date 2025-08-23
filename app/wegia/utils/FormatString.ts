class FormatString {

  slugify(text: string) {
    if(text) return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ç/g, 'c')
      .replace(/\s+/g, '-')
      .replace(/[^\w-]+/g, '')
      .toLowerCase()

      return text
  }

}

export default new FormatString()