import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDocFromServer } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";
import firebaseConfig from "../../firebase-applet-config.json";

// Initialize Firebase SDK
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId); /* CRITICAL: The app will break without this line */
export const functions = getFunctions(app, "asia-southeast1"); // Malaysia region is standard for JPN/KPM projects

// Types for Firebase Custom Claims
export interface CustomClaims {
  schoolIds?: string[];
  roles?: Record<string, "admin" | "penyelaras" | "pemerhati" | string>;
  defaultSchoolId?: string;
  isAdmin?: boolean;
}

// Validation function for DB connection
export async function testFirestoreConnection() {
  try {
    await getDocFromServer(doc(db, "test", "connection"));
    console.log("Firestore connection verified successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes("the client is offline")) {
      console.error("Please check your Firebase configuration. Client is currently offline.");
    }
  }
}

// ---------------------------------------------------------
// Typed Callable Placeholder APIs (as requested in Phase 2)
// ---------------------------------------------------------

export interface BootstrapSchoolRequest {
  schoolId: string;
  name: string;
  kodSekolah: string;
}

export interface InviteUserRequest {
  schoolId: string;
  email: string;
  role: "admin" | "penyelaras" | "pemerhati";
}

export interface RevokeAccessRequest {
  schoolId: string;
  userId: string;
}

export const bootstrapSchool = httpsCallable<BootstrapSchoolRequest, { success: boolean; schoolId: string }>(
  functions,
  "bootstrapSchool"
);

export const inviteSchoolUser = httpsCallable<InviteUserRequest, { success: boolean }>(
  functions,
  "inviteSchoolUser"
);

export const acceptPendingInvitesForCurrentUser = httpsCallable<void, { success: boolean; updatedClaims: any }>(
  functions,
  "acceptPendingInvitesForCurrentUser"
);

export const revokeSchoolAccess = httpsCallable<RevokeAccessRequest, { success: boolean }>(
  functions,
  "revokeSchoolAccess"
);

// ---------------------------------------------------------
// Hardened Firestore Error Handler (Firebase Integration Skill)
// ---------------------------------------------------------

export enum OperationType {
  CREATE = "create",
  UPDATE = "update",
  DELETE = "delete",
  LIST = "list",
  GET = "get",
  WRITE = "write",
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map((provider) => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || [],
    },
    operationType,
    path,
  };
  console.error("Firestore Error Exception Catch:", JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}
