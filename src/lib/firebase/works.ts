import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "./config";
import { INITIAL_PROJECTS, Project } from "@/data/projects";
import { slugifyResourceTitle } from "@/lib/resources";

const PROJECTS_COLLECTION = "projects";
const SETTINGS_COLLECTION = "settings";
const SETTINGS_DOC_ID = "general";

function normalizeFirestoreProject(id: string, data: Record<string, unknown>): Project {
  const deployment =
    data.deploymentDetails && typeof data.deploymentDetails === "object"
      ? (data.deploymentDetails as Project["deploymentDetails"])
      : undefined;

  return {
    id: String(data.id || id),
    slug: String(data.slug || id),
    title: String(data.title || "Untitled Work"),
    category: String(data.category || "Web Development"),
    projectStatus: String(data.projectStatus || "Completed"),
    shortDescription: String(data.shortDescription || ""),
    overview: String(data.overview || ""),
    problem: String(data.problem || ""),
    solution: String(data.solution || ""),
    features: Array.isArray(data.features) ? data.features.map((f) => String(f)) : [],
    technologyStack: Array.isArray(data.technologyStack)
      ? data.technologyStack.map((t) => String(t))
      : [],
    thumbnailUrl: String(data.thumbnailUrl || ""),
    galleryImages: Array.isArray(data.galleryImages)
      ? data.galleryImages.map((g) => String(g))
      : [],
    liveUrl: String(data.liveUrl || deployment?.productionUrl || ""),
    clientName: String(data.clientName || ""),
    completionDate: String(data.completionDate || ""),
    isFeatured: data.isFeatured !== false,
    qaMetrics:
      data.qaMetrics && typeof data.qaMetrics === "object"
        ? (data.qaMetrics as Project["qaMetrics"])
        : undefined,
    deploymentDetails: deployment,
    createdAt: typeof data.createdAt === "string" ? data.createdAt : undefined,
    updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : undefined,
  };
}

function sortNewestWorksFirst(items: Project[]): Project[] {
  return [...items].sort((a, b) => {
    const tA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const tB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return tB - tA;
  });
}

function buildWorkPayload(
  work: Project,
  createdAt: string,
  updatedAt: string
): { docId: string; payload: Record<string, unknown> } {
  const cleanSlug =
    slugifyResourceTitle(work.slug || work.title) || `work-${Date.now()}`;
  const docId = work.id?.trim() || cleanSlug;
  const cleanLiveUrl = (work.liveUrl || work.deploymentDetails?.productionUrl || "").trim();

  const payload: Record<string, unknown> = {
    id: docId.slice(0, 100),
    slug: cleanSlug.slice(0, 100),
    title: work.title.trim().slice(0, 200),
    category: (work.category.trim() || "Web Development").slice(0, 100),
    projectStatus: (work.projectStatus || "Completed").slice(0, 100),
    shortDescription: (work.shortDescription || "").trim().slice(0, 2000),
    overview: (work.overview || work.shortDescription || "").trim().slice(0, 10000),
    problem: (work.problem || "").trim().slice(0, 10000),
    solution: (work.solution || "").trim().slice(0, 10000),
    features: (work.features || []).map((f) => f.trim()).filter(Boolean).slice(0, 50),
    technologyStack: (work.technologyStack || [])
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 50),
    thumbnailUrl: (work.thumbnailUrl || "").trim().slice(0, 2000),
    galleryImages: (work.galleryImages || [])
      .map((g) => g.trim())
      .filter(Boolean)
      .slice(0, 50),
    liveUrl: cleanLiveUrl.slice(0, 2000),
    clientName: (work.clientName || "").trim().slice(0, 200),
    completionDate: (work.completionDate || new Date().getFullYear().toString())
      .trim()
      .slice(0, 100),
    isFeatured: work.isFeatured !== false,
    createdAt,
    updatedAt,
  };

  if (work.qaMetrics) {
    payload.qaMetrics = work.qaMetrics;
  }

  if (work.deploymentDetails || cleanLiveUrl) {
    payload.deploymentDetails = {
      development: work.deploymentDetails?.development || "AiVstack Studio",
      testing: work.deploymentDetails?.testing || "Production verified",
      distribution: work.deploymentDetails?.distribution || "Live web deployment",
      ...(cleanLiveUrl ? { productionUrl: cleanLiveUrl } : {}),
    };
  }

  return { docId, payload };
}

export async function markWorksInitialized(): Promise<void> {
  await setDoc(
    doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID),
    {
      worksInitialized: true,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

/**
 * Fetches works from Firestore. Before works are initialized in Firestore,
 * merges any remote works with built-in portfolio defaults. Once initialized,
 * Firestore is the single source of truth so admin edits and deletions persist.
 */
export async function getPublicWorks(): Promise<Project[]> {
  try {
    const [snapshot, settingsSnap] = await Promise.all([
      getDocs(collection(db, PROJECTS_COLLECTION)),
      getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID)).catch(() => null),
    ]);

    const isInitialized = Boolean(
      settingsSnap?.exists() && settingsSnap.data()?.worksInitialized
    );

    const remoteItems = sortNewestWorksFirst(
      snapshot.docs.map((d) =>
        normalizeFirestoreProject(d.id, d.data() as Record<string, unknown>)
      )
    );

    if (isInitialized) {
      return remoteItems;
    }

    if (remoteItems.length === 0) {
      return INITIAL_PROJECTS;
    }

    const remoteSlugs = new Set(remoteItems.map((item) => item.slug.toLowerCase()));
    const fallbackItems = INITIAL_PROJECTS.filter(
      (item) => !remoteSlugs.has(item.slug.toLowerCase())
    );

    return [...remoteItems, ...fallbackItems];
  } catch (err) {
    console.warn("Firestore getPublicWorks fallback:", err);
    return INITIAL_PROJECTS;
  }
}

export async function getAllAdminWorks(): Promise<{
  items: Project[];
  initialized: boolean;
}> {
  const [snapshot, settingsSnap] = await Promise.all([
    getDocs(collection(db, PROJECTS_COLLECTION)),
    getDoc(doc(db, SETTINGS_COLLECTION, SETTINGS_DOC_ID)).catch(() => null),
  ]);

  const items = sortNewestWorksFirst(
    snapshot.docs.map((d) =>
      normalizeFirestoreProject(d.id, d.data() as Record<string, unknown>)
    )
  );

  const initialized = Boolean(
    settingsSnap?.exists() && settingsSnap.data()?.worksInitialized
  );

  return { items, initialized };
}

export async function seedInitialWorksToFirestore(): Promise<Project[]> {
  const now = Date.now();
  const seeded: Project[] = [];

  // Preserve default display order when sorted newest-first
  for (let i = 0; i < INITIAL_PROJECTS.length; i++) {
    const work = INITIAL_PROJECTS[i];
    const ts = new Date(now - (i + 1) * 60_000).toISOString();
    const { docId, payload } = buildWorkPayload(work, ts, new Date().toISOString());
    await setDoc(doc(db, PROJECTS_COLLECTION, docId), payload, { merge: true });
    seeded.push(normalizeFirestoreProject(docId, payload));
  }

  await markWorksInitialized();
  return sortNewestWorksFirst(seeded);
}

export async function saveAdminWork(work: Project, isNew: boolean): Promise<Project> {
  const now = new Date().toISOString();
  const createdAt = isNew ? now : work.createdAt || now;
  const { docId, payload } = buildWorkPayload(work, createdAt, now);

  await setDoc(doc(db, PROJECTS_COLLECTION, docId), payload);
  await markWorksInitialized();

  return normalizeFirestoreProject(docId, payload);
}

export async function toggleWorkFeatured(id: string, isFeatured: boolean): Promise<void> {
  const docRef = doc(db, PROJECTS_COLLECTION, id);
  const existing = await getDoc(docRef);
  if (!existing.exists()) {
    throw new Error("Work not found in Firestore");
  }
  await setDoc(
    docRef,
    {
      ...existing.data(),
      isFeatured,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
  await markWorksInitialized();
}

export async function deleteAdminWork(id: string): Promise<void> {
  await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
  await markWorksInitialized();
}
