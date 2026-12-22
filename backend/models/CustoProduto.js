import mongoose from "mongoose";

const custoProdutoSchema = new mongoose.Schema(
  {
    produtoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Produto",
      required: true,
      unique: true,
      index: true
    },
    reference: {
      type: String,
      required: true,
      trim: true
    },
    precoRevendedor: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("CustoProduto", custoProdutoSchema);
