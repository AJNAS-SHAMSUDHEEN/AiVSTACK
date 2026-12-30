import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "./config";
import { INITIAL_PROJECTS, Project } from "@/data/projects";
import { slugifyResourceTitle } from "@/lib/resources";

const PROJECTS_COLLECTION = "projects";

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

/**
 * Fetches works from Firestore and merges with built-in portfolio case studies.
 * Newly added Firestore works appear first (newest createdAt first).
 */
export async function getPublicWorks(): Promise<Project[]> {
  try {
    const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
    if (snapshot.empty) {
      return INITIAL_PROJECTS;
    }

    const remoteItems = sortNewestWorksFirst(
      snapshot.docs.map((d) =>
        normalizeFirestoreProject(d.id, d.data() as Record<string, unknown>)
      )
    );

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

export async function getAllAdminWorks(): Promise<Project[]> {
  const snapshot = await getDocs(collection(db, PROJECTS_COLLECTION));
  if (snapshot.empty) {
    return [];
  }
  return sortNewestWorksFirst(
    snapshot.docs.map((d) =>
      normalizeFirestoreProject(d.id, d.data() as Record<string, unknown>)
    )
  );
}

export async function saveAdminWork(work: Project, isNew: boolean): Promise<Project> {
  const now = new Date().toISOString();
  const cleanSlug =
    slugifyResourceTitle(work.slug || work.title) || `work-${Date.now()}`;
  const docId = work.id?.trim() || cleanSlug;
  const cleanLiveUrl = (work.liveUrl || "").trim();

  const payload: Record<string, unknown> = {
    id: docId,
    slug: cleanSlug,
    title: work.title.trim(),
    category: work.category.trim() || "Web Development",
    projectStatus: work.projectStatus || "Completed",
    shortDescription: (work.shortDescription || "").trim(),
    overview: (work.overview || work.shortDescription || "").trim(),
    problem: (work.problem || "").trim(),
    solution: (work.solution || "").trim(),
    features: (work.features || []).map((f) => f.trim()).filter(Boolean).slice(0, 50),
    technologyStack: (work.technologyStack || [])
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 50),
    thumbnailUrl: (work.thumbnailUrl || "").trim(),
    galleryImages: (work.galleryImages || [])
      .map((g) => g.trim())
      .filter(Boolean)
      .slice(0, 50),
    liveUrl: cleanLiveUrl,
    clientName: (work.clientName || "").trim(),
    completionDate: (work.completionDate || new Date().getFullYear().toString()).trim(),
    isFeatured: work.isFeatured !== false,
    createdAt: isNew ? now : work.createdAt || now,
    updatedAt: now,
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

  await setDoc(doc(db, PROJECTS_COLLECTION, docId), payload);

  return normalizeFirestoreProject(docId, payload);
}

export async function deleteAdminWork(id: string): Promise<void> {
  await deleteDoc(doc(db, PROJECTS_COLLECTION, id));
}
