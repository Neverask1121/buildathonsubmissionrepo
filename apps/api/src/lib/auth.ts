import admin from "firebase-admin";

let initialized = false;

function initFirebaseAdmin() {
  if (initialized) return;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (projectId && clientEmail && privateKey) {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey })
    });
    initialized = true;
  }
}

export async function verifyAuthHeader(authHeader?: string) {
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return null;

  initFirebaseAdmin();
  if (!admin.apps.length) {
    return { uid: token, role: "customer", email: "dev@example.com", name: "Dev User" };
  }

  const decoded = await admin.auth().verifyIdToken(token);
  return {
    uid: decoded.uid,
    email: decoded.email ?? undefined,
    name: decoded.name ?? decoded.email ?? "User",
    role: (decoded.role as "customer" | "owner" | "admin") ?? "customer"
  };
}
