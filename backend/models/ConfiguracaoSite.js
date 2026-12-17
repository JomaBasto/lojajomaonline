import mongoose from "mongoose";

const configuracaoSiteSchema = new mongoose.Schema({
  chave: {
    type: String,
    required: true,
    unique: true
  },
  ordemColecoes: {
    type: [String],
    default: []
  }
});

export default mongoose.model("ConfiguracaoSite", configuracaoSiteSchema);