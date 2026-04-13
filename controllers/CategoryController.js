import Categoria from "../services/CategoryServices.js";

class CategoryController {
  async index(req, res) {
    try {
      const categoria = await Categoria.listar();
      return res.json(categoria);
    } catch (error) {
      console.log(error);
      return res.status(500).json({ error: "Erro ao buscar categorias" });
    }
  }

  async store(req, res) {
    try {
      const categoria = req.body; 
      await Categoria.criarCategoria(categoria);
      res.status(201).json({ message: "Categoria cadastrada com sucesso!" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao criar categoria" });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const categoria = req.body;
      await Categoria.atualizar(id, categoria);
      res.status(201).json({ message: "Categoria atualizada com sucesso!" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao atualizar categoria" });
    }
  }

  async delet(req, res) {
    try {
      const { id } = req.params;
      await Categoria.delete(id);
      res.status(201).json({ message: "Categoria deletada com sucesso!" });
    } catch (error) {
      res.status(500).json({ error: "Erro ao deletar categoria" });
    }
  }
}

export default new CategoryController();
