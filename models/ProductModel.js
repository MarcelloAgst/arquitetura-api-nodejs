class Produto {
  constructor({
    nome,
    descricao,
    preco,
    quantidade_estoque,
    status,
    marca,
    modelo,
    garantia_meses,
    destaque,
    categoria_id
  }) {
    this.nome = nome
    this.descricao = descricao
    this.preco = preco
    this.quantidade_estoque = quantidade_estoque
    this.status = status
    this.marca = marca
    this.modelo = modelo
    this.garantia_meses = garantia_meses
    this.destaque = destaque
    this.categoria_id = categoria_id
  }
}

export default Produto
