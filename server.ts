import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Permet de parser les requêtes JSON
  app.use(express.json());

  // Route de santé API
  app.get("/api/health", (req, res) => {
    res.json({ status: "alive", timestamp: new Date().toISOString() });
  });

  // Client de l'API Gemini (Lazy Initialization pour éviter les crashs si la clé n'est pas encore configurée)
  let aiClient: GoogleGenAI | null = null;
  function getAI() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("La variable d'environnement GEMINI_API_KEY est manquante. Veuillez la configurer dans l'onglet des secrets.");
      }
      aiClient = new GoogleGenAI({ apiKey });
    }
    return aiClient;
  }

  // Endpoint de chat interactif avec un compagnon de Gaming
  app.post("/api/chat", async (req: express.Request, res: express.Response) => {
    try {
      const { message, systemInstruction } = req.body;
      if (!message) {
        res.status(400).json({ error: "Le paramètre 'message' est obligatoire." });
        return;
      }

      const client = getAI();
      const response = await client.models.generateContent({
        model: "gemini-2.5-flash",
        contents: message,
        config: {
          systemInstruction: systemInstruction || "Tu es un compagnon de jeux vidéo expert et super sympathique appelé 'Pixel Companion'. Tu t'exprimes en français, avec de l'enthousiasme, du tutoiement chaleureux, et parfois de légères expressions ou métaphores vidéoludiques. Réponds au joueur de façon constructive, claire et inspirante.",
          temperature: 0.7,
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Erreur backend Gemini:", error);
      res.status(500).json({ 
        error: "Impossible d'obtenir une réponse de Pixel Companion.", 
        details: error.message || error,
        isKeyMissing: !process.env.GEMINI_API_KEY 
      });
    }
  });

  // Intégration de Vite
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[PASSION GAMING] Serveur démarré sur http://localhost:${PORT}`);
  });
}

startServer();
