import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "./config";
import { getSafeUrl } from "@/lib/resources";
import { SAMPLE_CLIENT_LOGOS } from "@/lib/clientLogoGenerator";

const CLIENT_LOGOS_COLLECTION = "clientLogos";
const SETTINGS_COLLECTION = "settings";
const SETTINGS_DOC_ID = "general";

export interface ClientLogo {
  id: string;
  name: string;
  logoUrl: string;
  websiteUrl: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Allows http/https URLs, relative paths, and safe raster/svg image data URLs.
 */
export function getSafeLogoSrc(raw?: string | null): string {
  if (!raw) return "";
  const trimmed = raw.trim();
  if (!trimmed) return "";

  if (
    /^data:image\/(png|jpeg|jpg|webp|gif|svg\+xml);base64,[a-zA-Z0-9+/=]+$/i.test(
      trimmed
    )
  ) {
    return trimmed;
  }

  return getSafeUrl(trimmed);
}

function normalizeClientLogo(id: string, data: Record<string, unknown>): ClientLogo {
  return {
    id,
    name: String(data.name || "Client"),
    logoUrl: String(data.logoUrl || ""),
    websiteUrl: String(data.websiteUrl || ""),
    published: Boolean(data.published),
    createdAt: typeof data.createdAt === "string" ? data.createdAt : new Date().toISOString(),
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : new Date().toISOString(),
  };
}

function sortNewestFirst(items: ClientLogo[]): ClientLogo[] {
  return [...items].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function markClientsInitialized(): Promise<void> {
  await setDoc(
    doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID),
    {
      clientsInitialized: true,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

export async function getPublicClientLogos(): Promise<ClientLogo[]> {
  try {
    const q = query(
      collection(db, CLIENT_LOGOS_COLLECTION),
      where("published", "==", true)
    );
    const [snapshot, settingsSnap] = await Promise.all([
      getDocs(q),
      getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID)).catch(() => null),
    ]);

    const items = sortNewestFirst(
      snapshot.docs.map((d) => normalizeClientLogo(d.id, d.data() as Record<string, unknown>))
    );

    if (items.length > 0) {
      return items;
    }

    const isInitialized = Boolean(
      settingsSnap?.exists() && settingsSnap.data()?.clientsInitialized
    );

    if (isInitialized) {
      return [];
    }

    return SAMPLE_CLIENT_LOGOS;
  } catch (err) {
    console.warn("Firestore getPublicClientLogos fallback:", err);
    return SAMPLE_CLIENT_LOGOS;
  }
}

export async function getAllAdminClientLogos(): Promise<{
  items: ClientLogo[];
  initialized: boolean;
}> {
  const [snapshot, settingsSnap] = await Promise.all([
    getDocs(collection(db, CLIENT_LOGOS_COLLECTION)),
    getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID)).catch(() => null),
  ]);

  const items = sortNewestFirst(
    snapshot.docs.map((d) => normalizeClientLogo(d.id, d.data() as Record<string, unknown>))
  );
  const initialized = Boolean(
    settingsSnap?.exists() && settingsSnap.data()?.clientsInitialized
  );

  return { items, initialized };
}

export async function seedSampleClientLogosToFirestore(): Promise<ClientLogo[]> {
  const now = new Date().toISOString();
  const seeded: ClientLogo[] = [];

  for (const sample of SAMPLE_CLIENT_LOGOS) {
    const { id, ...rest } = sample;
    const payload = {
      ...rest,
      updatedAt: now,
    };
    await setDoc(doc(db, CLIENT_LOGOS_COLLECTION, id), payload, { merge: true });
    seeded.push({ id, ...payload });
  }

  await markClientsInitialized();
  return sortNewestFirst(seeded);
}

export async function saveAdminClientLogo(
  input: Omit<ClientLogo, "createdAt" | "updatedAt"> & {
    createdAt?: string;
    updatedAt?: string;
  },
  isNew: boolean
): Promise<ClientLogo> {
  const now = new Date().toISOString();
  const docId = input.id?.trim() || `client-${Date.now()}`;

  const payload = {
    name: input.name.trim(),
    logoUrl: input.logoUrl.trim(),
    websiteUrl: input.websiteUrl.trim(),
    published: Boolean(input.published),
    createdAt: isNew ? now : input.createdAt || now,
    updatedAt: now,
  };

  await setDoc(doc(db, CLIENT_LOGOS_COLLECTION, docId), payload);
  await markClientsInitialized();

  return {
    id: docId,
    ...payload,
  };
}

export async function toggleClientLogoPublished(
  id: string,
  published: boolean
): Promise<void> {
  const docRef = doc(db, CLIENT_LOGOS_COLLECTION, id);
  const existing = await getDoc(docRef);
  if (!existing.exists()) {
    throw new Error("Client logo not found");
  }
  await setDoc(
    docRef,
    {
      ...existing.data(),
      published,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
  await markClientsInitialized();
}

export async function deleteAdminClientLogo(id: string): Promise<void> {
  await deleteDoc(doc(db, CLIENT_LOGOS_COLLECTION, id));
  await markClientsInitialized();
}
