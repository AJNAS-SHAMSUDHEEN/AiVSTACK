import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "./config";
import {
  DEFAULT_SEED_RESOURCE,
  ResourceItem,
  ResourceScriptItem,
  ResourceType,
  slugifyResourceTitle,
  sortResources,
} from "@/lib/resources";

const RESOURCES_COLLECTION = "resources";
const SETTINGS_COLLECTION = "settings";
const SETTINGS_DOC_ID = "general";

function toIsoString(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === "string") return val;
  if (val instanceof Timestamp) return val.toDate().toISOString();
  if (
    typeof val === "object" &&
    val !== null &&
    "toDate" in val &&
    typeof (val as { toDate: () => Date }).toDate === "function"
  ) {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

function normalizeScripts(raw: unknown): ResourceScriptItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === "object"))
    .map((entry) => ({
      title: String(entry.title || "").trim(),
      content: String(entry.content || ""),
    }))
    .filter((entry) => entry.content.trim().length > 0 || entry.title.length > 0);
}

function normalizeResourceDoc(id: string, data: Record<string, unknown>): ResourceItem {
  const rawType = String(data.type || "prompt").toLowerCase();
  const type: ResourceType =
    rawType === "pdf" || rawType === "file" || rawType === "link" ? rawType : "prompt";

  return {
    id,
    title: String(data.title || ""),
    titleMl: String(data.titleMl || ""),
    slug: String(data.slug || id),
    summary: String(data.summary || ""),
    summaryMl: String(data.summaryMl || ""),
    type,
    tag: String(data.tag || ""),
    keyword: String(data.keyword || ""),
    guide: String(data.guide || ""),
    steps: Array.isArray(data.steps) ? data.steps.map((s) => String(s)) : [],
    content: String(data.content || ""),
    scripts: normalizeScripts(data.scripts),
    fileUrl: String(data.fileUrl || ""),
    linkUrl: String(data.linkUrl || ""),
    note: String(data.note || ""),
    reelUrl: String(data.reelUrl || ""),
    coverImageUrl: String(data.coverImageUrl || ""),
    published: Boolean(data.published),
    pinned: Boolean(data.pinned),
    createdAt: toIsoString(data.createdAt),
    updatedAt: toIsoString(data.updatedAt),
  };
}

/**
 * Public read: fetches all published resources from Firestore (newest first).
 * Uses a single-field where('published', '==', true) query to satisfy Firestore rules
 * without requiring custom composite indexes.
 */
export async function getPublishedResources(): Promise<ResourceItem[]> {
  try {
    const q = query(
      collection(db, RESOURCES_COLLECTION),
      where("published", "==", true)
    );
    const [snapshot, settingsSnap] = await Promise.all([
      getDocs(q),
      getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID)).catch(() => null),
    ]);

    const items = snapshot.docs.map((d) =>
      normalizeResourceDoc(d.id, d.data() as Record<string, unknown>)
    );

    if (items.length > 0) {
      return sortResources(items);
    }

    const isInitialized =
      settingsSnap?.exists() && Boolean(settingsSnap.data()?.resourcesInitialized);

    if (isInitialized) {
      return [];
    }

    return [DEFAULT_SEED_RESOURCE];
  } catch (err) {
    console.warn("Firestore getPublishedResources fallback:", err);
    return [DEFAULT_SEED_RESOURCE];
  }
}

export async function getPublishedResourceBySlug(slug: string): Promise<ResourceItem | null> {
  const normalized = slug.trim().toLowerCase();
  const published = await getPublishedResources();
  return published.find((item) => item.slug.toLowerCase() === normalized) || null;
}

/**
 * Admin read: fetches all resources (published and unpublished).
 * Requires authenticated Firebase Admin user per firestore.rules.
 */
export async function getAllAdminResources(): Promise<{
  items: ResourceItem[];
  initialized: boolean;
}> {
  const [snapshot, settingsSnap] = await Promise.all([
    getDocs(collection(db, RESOURCES_COLLECTION)),
    getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID)).catch(() => null),
  ]);

  const items = sortResources(
    snapshot.docs.map((d) => normalizeResourceDoc(d.id, d.data() as Record<string, unknown>))
  );
  const initialized = Boolean(
    settingsSnap?.exists() && settingsSnap.data()?.resourcesInitialized
  );

  return { items, initialized };
}

export async function markResourcesInitialized(): Promise<void> {
  await setDoc(
    doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID),
    {
      resourcesInitialized: true,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

export async function saveAdminResource(
  input: Omit<ResourceItem, "createdAt" | "updatedAt"> & {
    createdAt?: string;
    updatedAt?: string;
  },
  isNew: boolean
): Promise<ResourceItem> {
  const now = new Date().toISOString();
  const docId = input.id?.trim() || input.slug.trim();

  const cleanedScripts =
    input.type === "prompt"
      ? (input.scripts || [])
          .map((s, idx) => ({
            title: s.title.trim() || `Script ${idx + 1}`,
            content: s.content,
          }))
          .filter((s) => s.content.trim().length > 0)
      : [];

  const primaryContent =
    input.type === "prompt"
      ? cleanedScripts[0]?.content ?? input.content
      : input.content.trim();

  const payload: Omit<ResourceItem, "id"> = {
    title: input.title.trim(),
    titleMl: input.titleMl.trim(),
    slug: input.slug.trim(),
    summary: input.summary.trim(),
    summaryMl: input.summaryMl.trim(),
    type: input.type,
    tag: input.tag.trim(),
    keyword: input.keyword.trim(),
    guide: (input.guide || "").trim(),
    steps: input.steps.map((s) => s.trim()).filter(Boolean),
    content: primaryContent,
    scripts: cleanedScripts,
    fileUrl: input.fileUrl.trim(),
    linkUrl: input.linkUrl.trim(),
    note: input.note.trim(),
    reelUrl: input.reelUrl.trim(),
    coverImageUrl: input.coverImageUrl.trim(),
    published: Boolean(input.published),
    pinned: Boolean(input.pinned),
    createdAt: isNew ? now : input.createdAt || now,
    updatedAt: now,
  };

  await setDoc(doc(db, RESOURCES_COLLECTION, docId), payload);
  await markResourcesInitialized();

  return {
    id: docId,
    ...payload,
  };
}

async function updateResourceBooleanFlag(
  id: string,
  field: "published" | "pinned",
  value: boolean
): Promise<void> {
  const docRef = doc(db, RESOURCES_COLLECTION, id);
  const existing = await getDoc(docRef);
  if (!existing.exists()) {
    throw new Error("Resource not found in Firestore");
  }
  await setDoc(
    docRef,
    {
      ...existing.data(),
      [field]: value,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
  await markResourcesInitialized();
}

export async function toggleResourcePublished(id: string, published: boolean): Promise<void> {
  await updateResourceBooleanFlag(id, "published", published);
}

export async function toggleResourcePinned(id: string, pinned: boolean): Promise<void> {
  await updateResourceBooleanFlag(id, "pinned", pinned);
}

export async function deleteAdminResource(id: string): Promise<void> {
  await deleteDoc(doc(db, RESOURCES_COLLECTION, id));
  await markResourcesInitialized();
}

export async function seedDefaultResourceToFirestore(): Promise<ResourceItem> {
  const now = new Date().toISOString();
  const { id, ...rest } = DEFAULT_SEED_RESOURCE;
  const payload = {
    ...rest,
    createdAt: DEFAULT_SEED_RESOURCE.createdAt || now,
    updatedAt: now,
  };
  await setDoc(doc(db, RESOURCES_COLLECTION, id), payload);
  await markResourcesInitialized();
  return {
    id,
    ...payload,
  };
}

export function uploadResourceFile(
  file: File,
  slug: string,
  folder: "files" | "covers",
  onProgress?: (pct: number) => void
): Promise<string> {
  const safeSlug = slugifyResourceTitle(slug) || "resource";
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const storageRef = ref(
    storage,
    `resources/${folder}/${safeSlug}-${Date.now()}-${safeName}`
  );

  return new Promise((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file);
    task.on(
      "state_changed",
      (snapshot) => {
        if (onProgress && snapshot.totalBytes > 0) {
          onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
        }
      },
      (error) => reject(error),
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}
