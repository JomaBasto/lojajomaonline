import express from "express";
import Produto from "../models/Produto.js";
import CustoProduto from "../models/CustoProduto.js";
import { verifyToken, isAdmin } from "../middleware/auth.js";

const router = express.Router();

router.use(verifyToken, isAdmin);

// Importar vários produtos de uma só vez
router.post("/lote", async (req, res) => {
  const criados = [];
  const erros = [];

  try {
    const produtos = req.body.produtos;

    if (!Array.isArray(produtos) || produtos.length === 0 || produtos.length > 50) {
      return res.status(400).json({
        message: "Envia entre 1 e 50 produtos."
      });
    }

    for (const item of produtos) {
      let produtoCriado = null;

      try {
        const name = String(item.name || "").trim();
        const reference = String(item.reference || "").trim();
        const description = String(item.description || "").trim();
        const precoRevendedor = Number(item.precoRevendedor);

        if (!name || !reference || !Number.isFinite(precoRevendedor) || precoRevendedor < 0) {
          throw new Error("Nome, referência e preço de revendedor são obrigatórios.");
        }

        if (await Produto.findOne({ reference })) {
          throw new Error("Já existe um produto com esta referência.");
        }

        const priceRecebido = Number(item.price);
        const price = Number.isFinite(priceRecebido) && priceRecebido > 0
          ? priceRecebido
          : Math.round(precoRevendedor * 2 * 100) / 100;

        if (!Number.isFinite(price) || price <= 0) {
          throw new Error("Preço de venda inválido. Confirma o preço de revendedor.");
        }

        const images = Array.isArray(item.images)
          ? item.images.filter(url => typeof url === "string" && /^https:\/\/\S+$/i.test(url))
          : [];

        const sizes = Array.isArray(item.sizes)
          ? [...new Set(item.sizes.map(size => String(size).trim()).filter(Boolean))]
          : [];

        const stockBySize = Array.isArray(item.stockBySize)
          ? item.stockBySize.map(entry => ({
              size: String(entry.size || "").trim(),
              stock: Number(entry.stock)
            }))
          : [];

        if (stockBySize.some(entry =>
          !entry.size || !Number.isInteger(entry.stock) || entry.stock < 0
        )) {
          throw new Error("Stock por tamanho inválido.");
        }

        const ultimoProdutoOrdenado = await Produto.findOne({ ordem: { $type: "number" } }).sort({ ordem: -1 }).select("ordem");
        const proximaOrdem = Number.isFinite(ultimoProdutoOrdenado?.ordem) ? ultimoProdutoOrdenado.ordem + 1 : 0;

        produtoCriado = await Produto.create({
          name,
          reference,
          description,
          price,
          ordem: proximaOrdem,
          images,
          sizes,
          stockBySize,
          category: String(item.category || "").trim()
        });

        await CustoProduto.create({
          produtoId: produtoCriado._id,
          reference,
          precoRevendedor
        });

        criados.push({
          id: produtoCriado._id,
          name,
          reference,
          price
        });
      } catch (error) {
        if (produtoCriado) {
          await Produto.findByIdAndDelete(produtoCriado._id);
        }

        erros.push({
          reference: String(item.reference || ""),
          message: error.message
        });
      }
    }

    return res.status(200).json({ criados, erros });
  } catch (error) {
    return res.status(500).json({
      message: "Erro ao importar produtos."
    });
  }
});

// Consultar o preço privado de revendedor
router.get("/custos/:produtoId", async (req, res) => {
  try {
    const custo = await CustoProduto.findOne({
      produtoId: req.params.produtoId
    }).select("reference precoRevendedor");

    if (!custo) {
      return res.status(404).json({ message: "Custo não encontrado." });
    }

    return res.json(custo);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao consultar custo." });
  }
});

// Alterar o preço privado de revendedor
router.put("/custos/:produtoId", async (req, res) => {
  try {
    const precoRevendedor = Number(req.body.precoRevendedor);

    if (!Number.isFinite(precoRevendedor) || precoRevendedor < 0) {
      return res.status(400).json({ message: "Preço de revendedor inválido." });
    }

    const custo = await CustoProduto.findOneAndUpdate(
      { produtoId: req.params.produtoId },
      { precoRevendedor },
      { new: true, runValidators: true }
    ).select("reference precoRevendedor");

    if (!custo) {
      return res.status(404).json({ message: "Custo não encontrado." });
    }

    return res.json(custo);
  } catch (error) {
    return res.status(500).json({ message: "Erro ao atualizar custo." });
  }
});

export default router;

