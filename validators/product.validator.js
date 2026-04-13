export function validarCamposObrigatorios(produto) {
  const camposObrigatorios = ["nome", "preco", "descricao"];
  const camposFaltando = [];

  camposObrigatorios.forEach((campo) => {
    if (
      produto[campo] === undefined ||
      produto[campo] === null ||
      produto[campo].toString().trim() === ""
    ) {
      //  .trim -> Serve para remover espaços
      camposFaltando.push(campo);
    }
  });

  if (camposFaltando.length > 0) {
    // .join -> É utilizado para juntar, transformar todos os elementos do array
    // em uma unica strung!
    //! const frutas = ["Maçã", "Banana", "Uva"]
    //! console.log(frutas.join()) -> Maçã,Banana,Uva
    // .join(" - ")
    throw new Error(
      `Campos obrigatórios não preenchidos: ${camposFaltando.join(",")}`,
    );
  }
}

export function validarPreco(produto) {
  // typeof -> Determina o tipo de dado (númerico, string, etc) e retorna pra gente
  if (typeof produto.preco !== "number" || produto.preco <= 0) {
    throw new Error("Preço deve ser maior que zero!");
  }
}

export function validarEstoque(produto) {
  if (produto.preco === null || produto.preco < 0) {
    throw new Error("Estoque não pode ser negativo!");
  }
}