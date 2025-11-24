const { db } = require("../config/firebase");

exports.downloadFile = async (req, res) => {
  try {
    const { fileId, password } = req.body;

    const doc = await db.collection("unzippedFiles").doc(fileId).get();
    if (!doc.exists)
    
      return res.status(404).json({ error: "Archivo no existe" });

    const file = doc.data();

    if (password !== file.name)
      return res.status(403).json({ error: "Contraseña incorrecta" });


    const encodedPath = encodeURIComponent(file.storagePath);

    const downloadURL =
      `http://127.0.0.1:9199/v0/b/fir-admin-7c0a1.firebasestorage.app/o/${encodedPath}?alt=media`;

    return res.json({ downloadURL });

  } catch (err) {
    console.error("🔥 ERROR REAL EN BACKEND:", err);
    res.status(500).json({ error: err.message });
  }
};
