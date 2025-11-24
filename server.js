const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

// const uploadZipRoutes = require("./src/routes/uploadZip.routes");
const downloadFileRoutes = require("./src/routes/downloadFile.routes");

const app = express();
const PORT = process.env.PORT || 3000;
const CARPETA_DESCOMPRIMIDOS = path.join(__dirname, "src/unzipped");

app.use(cors());
app.use(express.json({ limit: "500mb" }));
app.use(express.urlencoded({ limit: "500mb", extended: true }));

app.use((req, res, next) => {
  req.setTimeout(10 * 60 * 1000);
  next();
});

// app.use("/upload-zip", uploadZipRoutes);
app.use("/download-file", downloadFileRoutes);

app.get("/list-files", (req, res) => {
  try {
    if (!fs.existsSync(CARPETA_DESCOMPRIMIDOS)) {
      fs.mkdirSync(CARPETA_DESCOMPRIMIDOS, { recursive: true });
    }

    const archivos = fs.readdirSync(CARPETA_DESCOMPRIMIDOS).map((archivo) => {
      const info = fs.statSync(path.join(CARPETA_DESCOMPRIMIDOS, archivo));
      const nombreOriginal = archivo.split("_").slice(1).join("_");

      return {
        id: archivo,
        name: nombreOriginal,
        size: info.size,
        localPath: archivo,
      };
    });

    res.json({ files: archivos });
  } catch (error) {
    console.error("Error al listar archivos:", error);
    res.status(500).json({ error: "No se pudieron listar los archivos" });
  }
});

// Iniciar servidor
const servidor = app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
