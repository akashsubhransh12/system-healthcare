import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import client from "prom-client";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  // ==============================
  // Prometheus Metrics Setup
  // ==============================

  const collectDefaultMetrics = client.collectDefaultMetrics;

  collectDefaultMetrics();

  app.get("/metrics", async (req, res) => {
    try {
      res.set("Content-Type", client.register.contentType);
      res.end(await client.register.metrics());
    } catch (error) {
      res.status(500).end(error);
    }
  });

  // ==============================
  // Middleware
  // ==============================

  app.use(express.json({ limit: "50mb" }));

  // ==============================
  // Gemini AI Initialization
  // ==============================

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });

  // ==============================
  // API Routes
  // ==============================

  app.get("/api/metrics", (req, res) => {
    res.set("Content-Type", "text/plain");

    res.send(`
# HELP http_request_duration_seconds API Latency
# TYPE http_request_duration_seconds gauge
http_request_duration_seconds 0.042

# HELP cpu_usage_percent System CPU Load
# TYPE cpu_usage_percent gauge
cpu_usage_percent 14.2

# HELP memory_usage_bytes Memory consumption
# TYPE memory_usage_bytes gauge
memory_usage_bytes 2.57e+09
    `);
  });

  app.post("/api/analyze-report", async (req, res) => {
    try {
      const { reportType, reportData, mimeType, patientInfo } = req.body;

      const model = "gemini-3-flash-preview";

      const systemInstruction = `
You are a highly experienced clinical assistant.

Your task is to analyze medical reports (X-rays, blood tests, etc.) provided by doctors.

Guidelines:
1. Explain findings clearly and professionally.
2. Identify abnormalities.
3. Suggest follow-up tests or medicine categories.
4. Fill structured JSON fields.
5. Never provide a final diagnosis.

Return JSON format:
{
  "analysis": "string",
  "findings": [],
  "suggestedMedicines": [],
  "formFields": {}
}
`;

      const prompt = `
Analyze this ${reportType} for patient ${
        patientInfo?.name || "Unknown"
      }.

${
  patientInfo
    ? `Patient Details:
Age: ${patientInfo.age}
Gender: ${patientInfo.gender}`
    : ""
}
`;

      const part =
        mimeType && reportData
          ? {
              inlineData: {
                data: reportData,
                mimeType: mimeType,
              },
            }
          : {
              text: reportData,
            };

      const response = await ai.models.generateContent({
        model,
        contents: [
          {
            role: "user",
            parts: [{ text: prompt }, part],
          },
        ],
        config: {
          systemInstruction,
          responseMimeType: "application/json",
        },
      });

      const resultText = response.text;

      try {
        res.json(JSON.parse(resultText));
      } catch (parseError) {
        console.error("JSON Parse Error:", resultText);

        res.json({
          analysis: resultText,
          findings: ["Check analysis section"],
          suggestedMedicines: ["Consult medical professional"],
          formFields: {},
        });
      }
    } catch (error: any) {
      console.error("AI Analysis Error:", error);

      res.status(500).json({
        error: error.message || "Internal Server Error",
      });
    }
  });

  // ==============================
  // Vite Dev Server
  // ==============================

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
      },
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

  // ==============================
  // Start Server
  // ==============================

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
    console.log(`Prometheus metrics available at /metrics`);
  });
}

startServer().catch((error) => {
  console.error("Server startup failed:", error);
});