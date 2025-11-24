const { onObjectFinalized } = require("firebase-functions/v2/storage");
const { getStorage } = require("firebase-admin/storage");
const { getFirestore, FieldValue } = require("firebase-admin/firestore");
const admin = require("firebase-admin");
const AdmZip = require("adm-zip");

admin.initializeApp();

exports.onZipUpload = onObjectFinalized(async (event) => {
  const filePath = event.data.name;

  if (!filePath.startsWith("zipUploads/")) {
    console.log("Archivos fuera de zipUploads son ignorados:", filePath);
    return;
  }

  console.log("Procesando ZIP:", filePath);

  const bucket = getStorage().bucket();
  const zipFile = bucket.file(filePath);

  const [zipBuffer] = await zipFile.download();
  const zip = new AdmZip(zipBuffer);
  const entries = zip.getEntries();

  const db = getFirestore();

  for (const entry of entries) {
    if (entry.isDirectory) continue;

    const buffer = entry.getData();
    const cleanName = entry.entryName.replace(/[^\w-.()]/g, "_");
    const destPath = `unzipped/${Date.now()}_${cleanName}`;

    const newFile = bucket.file(destPath);
    await newFile.save(buffer);

    await db.collection("unzippedFiles").add({
      name: cleanName,
      zipSource: filePath,
      storagePath: destPath,
      size: buffer.length,
      uploadedAt: FieldValue.serverTimestamp(),
    });

    console.log("Archivo extraído:", cleanName);
  }

  console.log("ZIP procesado correctamente:", filePath);
});
