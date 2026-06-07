import { useState, useEffect } from "react";
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  setDoc,
  getDocs,
  deleteDoc,
  addDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth, handleFirestoreError, OperationType } from "../lib/firebase";
import { useAuth } from "../features/auth/AuthProvider";
import { mockFaqs, mockDocuments, mockForms, FaqItem, DocumentItem, FormItem } from "../data/mockData";
import { Member } from "../types/member";
import { Meeting } from "../types/meeting";

// ---------------------------------------------------------
// SECTION 1: GENERIC FIREBASE DATA FETCHING HOOK WITH REAL-TIME LISTENING
// ---------------------------------------------------------

export interface HookState<T> {
  data: T[];
  loading: boolean;
  error: Error | null;
}

/**
 * Generic real-time synchronization hook for Firestore collection queries
 */
export function useFirestoreQuery<T>(
  collectionPath: string,
  queryConstraints: any[] = [],
  defaultValue: T[] = [],
  autoSeedFn?: () => Promise<void>
): HookState<T> {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    let isMounted = true;

    const colRef = collection(db, collectionPath);
    const q = queryConstraints.length > 0 ? query(colRef, ...queryConstraints) : colRef;

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        if (!isMounted) return;

        const results: T[] = [];
        snapshot.forEach((docSnap) => {
          results.push({ id: docSnap.id, ...docSnap.data() } as unknown as T);
        });

        // Auto-seed if empty and helper function is defined
        if (results.length === 0 && autoSeedFn) {
          try {
            await autoSeedFn();
          } catch (err) {
            console.warn("Auto-seeding skipped or failed: ", err);
          } finally {
            if (isMounted) {
              setData([]);
              setLoading(false);
              setError(null);
            }
          }
        } else {
          setData(results);
          setLoading(false);
          setError(null);
        }
      },
      (err) => {
        if (!isMounted) return;
        console.error(`Firestore error listening to path ${collectionPath}:`, err);
        setError(err);
        setLoading(false);
        try {
          handleFirestoreError(err, OperationType.GET, collectionPath);
        } catch (wrappedErr: any) {
          // Wrapped error is logged to console and can be handled by page UI
        }
      }
    );

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [collectionPath, JSON.stringify(queryConstraints)]);

  return { data: data.length > 0 ? data : defaultValue, loading, error };
}

// ---------------------------------------------------------
// SECTION 2: MAPPING UTILITIES (Firestore document to Typed Frontend structures)
// ---------------------------------------------------------

export const mapFirestoreDocToMember = (docData: any): Member => {
  return {
    id: docData.id || "",
    name: docData.name || "N/A",
    category: docData.category || "Ibu Bapa",
    email: docData.email || "",
    phone: docData.phone || "",
    status: docData.status || "Aktif",
    role: docData.role || "",
    positionId: docData.positionId || "",
    joinedDate: docData.joinedDate || new Date().toISOString().split("T")[0],
  };
};

export const mapFirestoreDocToMeeting = (docData: any): Meeting => {
  return {
    id: docData.id || "",
    schoolId: docData.schoolId || "",
    title: docData.title || "Mesyuarat Agung PIBG",
    type: docData.type || "MAT",
    date: docData.date || new Date().toISOString().split("T")[0],
    time: docData.time || "09:00 AM",
    venue: docData.venue || "Dewan Sekolah",
    status: docData.status || "Draf",
    noticeIssued: !!docData.noticeIssued,
    noticeDate: docData.noticeDate || "",
    quorumRequired: docData.quorumRequired || 30,
    quorumPresentCount: docData.quorumPresentCount || 0,
    attendance: docData.attendance || [],
    proposals: docData.proposals || [],
    minutesStatus: docData.minutesStatus || "Tiada",
    minutesFileUrl: docData.minutesFileUrl || "",
    minutesApprovedBy: docData.minutesApprovedBy || "",
    agenda: docData.agenda || [],
  };
};

// ---------------------------------------------------------
// SECTION 3: SPECIFIC FEATURE HOOKS WITH SEEDERS
// ---------------------------------------------------------

/**
 * Hook for Public FAQs
 */
export function usePublicFaqs() {
  const seedFaqs = async () => {
    console.log("Seeding public faqs to Firestore...");
    try {
      for (const faq of mockFaqs) {
        await setDoc(doc(db, "pibg_public_faqs", faq.id), {
          question: faq.question,
          answer: faq.answer,
          category: faq.category,
        });
      }
    } catch (err) {
      console.error("Gagal melakukan seeding FAQs:", err);
    }
  };

  return useFirestoreQuery<FaqItem>("pibg_public_faqs", [], mockFaqs, seedFaqs);
}

/**
 * Hook for Public Documents
 */
export function usePublicDocuments() {
  const seedDocs = async () => {
    console.log("Seeding public documents...");
    try {
      for (const d of mockDocuments) {
        await setDoc(doc(db, "pibg_public_documents", d.id), d);
      }
    } catch (err) {
      console.error("Gagal melakukan seeding documents:", err);
    }
  };

  return useFirestoreQuery<DocumentItem>("pibg_public_documents", [], mockDocuments, seedDocs);
}

/**
 * Hook for Public Forms
 */
export function usePublicForms() {
  const seedForms = async () => {
    try {
      for (const f of mockForms) {
        await setDoc(doc(db, "pibg_public_forms", f.id), f);
      }
    } catch (err) {
      console.error("Gagal melakukan seeding forms:", err);
    }
  };

  return useFirestoreQuery<FormItem>("pibg_public_forms", [], mockForms, seedForms);
}

/**
 * Hook for School Specific Profile
 */
export function useSchoolProfile(schoolId: string) {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!schoolId) return;
    setLoading(true);

    const docRef = doc(db, "schools", schoolId);
    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (docSnap.exists()) {
          setProfile({ id: docSnap.id, ...docSnap.data() });
        } else {
          // Fallback info if school document has not been bootstrapped physically
          setProfile({
            id: schoolId,
            name: schoolId === "WBA0021" ? "SK Taman Melati" : "Sekolah Kementerian Pendidikan",
            state: "Wilayah Persekutuan Kuala Lumpur",
          });
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [schoolId]);

  return { data: profile, loading, error };
}

/**
 * Hook for School Members
 */
export function useSchoolMembers(schoolId: string) {
  const constraints = [where("schoolId", "==", schoolId)];
  const colPath = `schools/${schoolId}/pibg_members`;

  const seedMembers = async () => {
    const { INITIAL_MEMBERS } = await import("../data/mockMembers");
    console.log("Seeding school members...");
    try {
      for (const m of INITIAL_MEMBERS) {
        await setDoc(doc(db, colPath, m.id), {
          schoolId,
          name: m.name,
          category: m.category,
          email: m.email,
          phone: m.phone,
          status: m.status,
          role: m.role,
          joinedDate: m.joinedDate,
        });
      }
    } catch (err) {
      console.error("Gagal melakukan seeding members:", err);
    }
  };

  return useFirestoreQuery<Member>(colPath, constraints, [], seedMembers);
}

/**
 * Generic operations for CRUD mutation in school components
 */
export const useSchoolMutations = (schoolId: string, subCollection: string) => {
  const path = `schools/${schoolId}/${subCollection}`;

  const addDocument = async (id: string, payload: any) => {
    try {
      const docRef = doc(db, path, id);
      await setDoc(docRef, { ...payload, schoolId, updatedAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${path}/${id}`);
    }
  };

  const updateDocument = async (id: string, payload: any) => {
    try {
      const docRef = doc(db, path, id);
      await updateDoc(docRef, { ...payload, updatedAt: serverTimestamp() });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `${path}/${id}`);
    }
  };

  const deleteDocument = async (id: string) => {
    try {
      const docRef = doc(db, path, id);
      await deleteDoc(docRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${path}/${id}`);
    }
  };

  return { addDocument, updateDocument, deleteDocument };
};
