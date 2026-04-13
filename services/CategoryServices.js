import Categoria from "../models/CategoryModel.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js";

class CategoryServices {
  async listar() {
    return await CategoryRepository.getAllCategorys();
  }

  async criarCategoria(data) {
    const categoria = new Categoria(data);
    console.log(categoria);

    return await CategoryRepository.createCategory(data);
  }

  async atualizar(id, data) {
    if (!id) {
      throw new Error("ID da Categoria é obrigatório!");
    }

    const categoriaAtual = await CategoryRepository.getById(id);
    if (!categoriaAtual) {
      throw new Error("Categoria não encontrada!");
    }

    const categoria = new Categoria(data);
    console.log(categoria);
    return await CategoryRepository.updateCategory(id, data);

    // const categoria = new Categoria(data)
    // console.log(categoria)

    // return await CategoryRepository.updateCategory(id, data)
  }

  async desativar(id) {
    if (!id || isNaN(id)) {
      throw new Error("ID da categoria é obrigatório!");
    }

    // Verificando se categoria existe
    const categoria = Categoria.getById(id);

    if (!categoria) {
      throw new Error("Categoria não encontrada!");
    }

    // Desativando a categoria encontrada!
    await Categoria.updateStatus(id, 0);

    // Desativando produtos da categoria
    await ProductRepository.desativarPorCategoria(id);

    return { message: "Categoria e produtos desativados com sucesso!" };
  }

  async delete(id) {
    const totalProdutos = await ProductRepository.countByCategoria(id);

    if (totalProdutos > 0) {
      throw new Error(
        "Não é possivel excluir categoria com produtos vinculados",
      );
    }
    
    return await CategoryRepository.deletCategory(id);
  }
}

export default new CategoryServices();
