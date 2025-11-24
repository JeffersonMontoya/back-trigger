// const AdmZip = require("adm-zip");
// const { admin, db, bucket } = require("../config/firebase");


// const path = require("path");
// const fs = require("fs");
// const UNZIPPED_DIR = path.join(__dirname, "../unzipped");
// if (!fs.existsSync(UNZIPPED_DIR)) fs.mkdirSync(UNZIPPED_DIR);

// exports.uploadZip = async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No se recibió archivo" });

//     console.log("Archivo recibido:", req.file.originalname);

//     const zip = new AdmZip(req.file.buffer);
//     const entries = zip.getEntries();

//     const uploaded = [];

//     for (const entry of entries) {
//       if (entry.isDirectory) continue;

//       const buffer = entry.getData();
//       const fileName = entry.entryName;
//       const fileNameFormat = fileName.replace(/[^\w-.()]/g, "_");
//       const storageName = `${Date.now()}_${fileNameFormat}`;


//       const fileUpload = bucket.file(`unzipped/${storageName}`);

//       await fileUpload.save(buffer, {
//         metadata: { contentType: "application/octet-stream" },
//       });

  
//       const [downloadURL] = await fileUpload.getSignedUrl({
//         action: "read",
//         expires: "03-01-2030",
//       });

  
//       const docRef = await db.collection("unzippedFiles").add({
//         name: fileNameFormat,
//         storagePath: `unzipped/${storageName}`,
//         downloadURL,
//         uploadedAt: admin.firestore.FieldValue.serverTimestamp(),

//         size: buffer.length,
//       });

//       uploaded.push({ id: docRef.id, name: fileNameFormat });
//       console.log("Archivo subido y metadata creada:", fileNameFormat);
//     }

   

//     res.json({
//       success: true,
//       message: `${uploaded.length} archivos subidos y guardados en Firestore Emulator.`,
//       files: uploaded,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// };
