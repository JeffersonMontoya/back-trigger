const admin = require("firebase-admin");
const serviceAccount = require("../../serviceAccountKey.json");


if (process.env.NODE_ENV !== "production") {
  process.env.FIREBASE_STORAGE_EMULATOR_HOST = "localhost:9199";
  process.env.FIRESTORE_EMULATOR_HOST = "localhost:8081";
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  storageBucket: "fir-admin-7c0a1.appspot.com"
});

const db = admin.firestore();
const bucket = admin.storage().bucket();

module.exports = { admin, db, bucket };


