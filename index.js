import express from "express";
import fetch from "node-fetch";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/stats/:plataforma/:jogador", async (req, res) => {
  const { plataforma, jogador } = req.params;

  try {
    const resposta = await fetch(
      `https://api.tracker.gg/api/v2/r6/standard/profile/${plataforma}/${jogador}`,
      {
        headers: {
          "TRN-Api-Key": process.env.TRACKER_API_KEY   // 🔑 chave de API via variável de ambiente
        }
      }
    );

    if (!resposta.ok) {
      return res.status(resposta.status).json({ error: "Erro ao acessar API externa" });
    }

    const dados = await resposta.json();
    res.json(dados);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro no proxy" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Proxy rodando na porta ${PORT}`);
});
