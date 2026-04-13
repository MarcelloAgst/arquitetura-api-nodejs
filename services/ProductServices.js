import ProductModel from "../models/ProductModel.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js"
import { validarCamposObrigatorios, validarPreco, validarEstoque } from "../validators/product.validator.js";

class ProductService {
  async listar() {
    return await ProductRepository.getAllProducts();
  }

  async criarProduto(data) {
    validarCamposObrigatorios(data);
    validarPreco(data);
    validarEstoque(data);

    // getById (idCorreto)
    // Vai me retornar todas as informações da categoria!
    let categoria = await CategoryRepository.getById(data.categoria_id);

    if (!categoria) {
      throw new Error("Categoria não existe!");
    }
    if (categoria.status === 0) {
      throw new Error(
        "Não é possível cadastrar produto em categoria desativada! ",
      );
    }

    if (data.destaque) {
      let quantidade = await ProductRepository.countDestaques();

    if (quantidade >= 5) {
      throw new Error("Limite de produtos em destaque atinigido");
    }
  }

    // Model -> Cuida da estrutura dos dados
    const produto = new ProductModel(data);

    // Repository -> Cuida do banco (INSERT, UPDATE, SELECT)
    return await ProductRepository.createProduct(produto);
  }

  async atualizar(id, data) {
    if (!id) {
      throw new Error("ID do Produto é obrigatório!");
    }

    const produtoAtual = await ProductRepository.getById(id);

    if (!produtoAtual) {
      throw new Error("Produto não encontrado!");
    }

    if (data.categoria_id) {
      const categoria = await CategoryRepository.getById(data.categoria_id);

      if (!categoria || categoria.status === 0) {
        throw new Error("Categoria inválida ou desativada!");
      }
    }

    validarCamposObrigatorios(data);
    validarPreco(data);
    validarEstoque(data);

    if (data.destaque && !produtoAtual.destaque) {
      const quantidade = await ProductRepository.countDestaques();

      if (quantidade >= 5) {
        throw new Error("Limite de produtos em destaques atingido!");
      }
    }

    // Model -> Cuida da estrutura dos dados
    const produto = new ProductModel(data);

    // Repository -> Cuida do banco (INSERT, UPDATE, SELECT)
    return await ProductRepository.updateProduct(id, produto);
  }

  async deletar(id) {
    if (!id) {
      throw new Error("ID do produto é obrigatório!");
    }

    return await ProductRepository.deletProduct(id);
  }
}

export default new ProductService();
