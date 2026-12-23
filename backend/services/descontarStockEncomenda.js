import mongoose from "mongoose";
import Encomenda from "../models/Encomenda.js";
import Produto from "../models/Produto.js";

export async function descontarStockEncomenda(encomendaId) {
  const session = await mongoose.startSession();
  let resultado = null;

  try {
    await session.withTransaction(async () => {
      const encomenda = await Encomenda.findOneAndUpdate(
        {
          _id: encomendaId,
          estado: { $in: ["Pago", "Paga"] },
          stockDescontado: { $ne: true }
        },
        { $set: { stockDescontado: true } },
        { new: true, session }
      );

      if (!encomenda) {
        resultado = {
          descontado: false,
          motivo: "Já descontado ou encomenda não paga."
        };
        return;
      }

      const quantidades = new Map();

      for (const item of encomenda.items || []) {
        const produtoId = String(item.produtoId || "");

        // Artigos antigos sem produto associado não têm controlo de stock.
        if (!mongoose.Types.ObjectId.isValid(produtoId)) {
          continue;
        }

        const produto = await Produto.findById(produtoId)
          .select("stockBySize")
          .session(session);

        // Só os produtos importados com controlo ativo são considerados.
        if (!produto || !Array.isArray(produto.stockBySize) || produto.stockBySize.length === 0) {
          continue;
        }

        const tamanho = String(item.size || "").trim();
        const quantidade = Number(item.qty);

        if (!tamanho || !Number.isInteger(quantidade) || quantidade < 1) {
          throw new Error(
            "A encomenda contém um artigo com tamanho ou quantidade inválidos."
          );
        }

        const chave = `${produtoId}|${tamanho}`;
        quantidades.set(chave, (quantidades.get(chave) || 0) + quantidade);
      }

      for (const [chave, quantidade] of quantidades) {
        const separador = chave.indexOf("|");
        const produtoId = chave.slice(0, separador);
        const tamanho = chave.slice(separador + 1);

        const produto = await Produto.findOneAndUpdate(
          {
            _id: produtoId,
            stockBySize: {
              $elemMatch: {
                size: tamanho,
                stock: { $gte: quantidade }
              }
            }
          },
          { $inc: { "stockBySize.$.stock": -quantidade } },
          { new: true, session }
        );

        if (!produto) {
          throw new Error(
            `Stock insuficiente ou tamanho não encontrado: ${tamanho}.`
          );
        }

        produto.sizes = (produto.stockBySize || [])
          .filter(item => Number(item.stock) > 0)
          .map(item => item.size);

        await produto.save({ session });
      }

      resultado = {
        descontado: quantidades.size > 0,
        motivo: quantidades.size === 0
          ? "Encomenda sem produtos com controlo de stock."
          : undefined
      };
    });

    return resultado;
  } finally {
    await session.endSession();
  }
}
