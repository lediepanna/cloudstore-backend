import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes simulating Microservices architecture
  app.get("/api/products", async (req, res) => {
    try {
      console.log("[GATEWAY] Routing request to: product-service");
      const response = await axios.get("https://fakestoreapi.com/products");
      res.json(response.data);
    } catch (error) {
      res.status(500).json({ error: "Product Service Unreachable" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      console.log(`[GATEWAY] Routing request to: product-service/product/${req.params.id}`);
      const response = await axios.get(`https://fakestoreapi.com/products/${req.params.id}`);
      res.json(response.data);
    } catch (error) {
      res.status(500).json({ error: "Product Service Error" });
    }
  });

  app.get("/api/system/status", (req, res) => {
    res.json({
      services: [
        { name: "product-service", status: "UP", latency: "12ms" },
        { name: "userorder-service", status: "UP", latency: "24ms" },
        { name: "auth-service", status: "UP", latency: "8ms" },
      ],
      build: "v2.5.1-stable",
      timestamp: new Date().toISOString()
    });
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production static serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
