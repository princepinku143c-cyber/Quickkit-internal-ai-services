import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const QUICKKITAI_VERCEL_PROJECT_ID = "prj_6L53sWrE1IW89n2ROZAU6BaSiRnk";

/**
 * Validate the Firebase project binding before a QuickKitAI Vercel build.
 *
 * Other Vercel projects may share this repository but have different runtime
 * contracts. They must not inherit QuickKitAI's Firebase build requirement.
 * This checks client/Admin alignment within one deployment; it does not certify
 * that Preview and Production use separate Firebase projects.
 */
export function validateFirebaseBuildEnvironment(env = process.env) {
  const deploymentEnvironment = typeof env.VERCEL_ENV === "string"
    ? env.VERCEL_ENV.trim().toLowerCase()
    : "";
  const isVercelBuild = env.VERCEL === "1" || deploymentEnvironment.length > 0;

  if (!isVercelBuild || deploymentEnvironment === "development") {
    return { skipped: true, reason: "not-a-vercel-preview-or-production-build" };
  }
  if (!["preview", "production"].includes(deploymentEnvironment)) {
    throw new Error("VERCEL_ENV must be preview or production for a Vercel build.");
  }

  const vercelProjectId = typeof env.VERCEL_PROJECT_ID === "string"
    ? env.VERCEL_PROJECT_ID.trim()
    : "";
  if (vercelProjectId && vercelProjectId !== QUICKKITAI_VERCEL_PROJECT_ID) {
    return { skipped: true, reason: "not-quickkitai-project" };
  }
  if (!vercelProjectId) {
    const deploymentUrl = typeof env.VERCEL_URL === "string" ? env.VERCEL_URL.trim() : "";
    if (deploymentUrl.startsWith("quickkit-internal-ai-services-")) {
      throw new Error("VERCEL_PROJECT_ID is required to safely scope QuickKitAI Firebase build validation.");
    }
    return { skipped: true, reason: "project-scope-unavailable" };
  }

  const clientProjectId = typeof env.VITE_FIREBASE_PROJECT_ID === "string"
    ? env.VITE_FIREBASE_PROJECT_ID.trim()
    : "";
  const adminProjectId = typeof env.FIREBASE_PROJECT_ID === "string"
    ? env.FIREBASE_PROJECT_ID.trim()
    : "";

  if (!clientProjectId || !adminProjectId) {
    throw new Error(
      "Firebase build configuration is incomplete: both VITE_FIREBASE_PROJECT_ID and FIREBASE_PROJECT_ID are required.",
    );
  }
  if (clientProjectId !== adminProjectId) {
    throw new Error("Firebase client and Admin project IDs must match for the Vercel deployment.");
  }

  return { skipped: false, environment: deploymentEnvironment };
}

const isDirectExecution = process.argv[1]
  && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectExecution) {
  const result = validateFirebaseBuildEnvironment();
  if (result.skipped) {
    console.log("SKIP: Firebase project-binding validation is not applicable to this Vercel project/environment.");
  } else {
    console.log(
      `PASS: Firebase client/Admin project binding is present and consistent for QuickKitAI Vercel ${result.environment}.`,
    );
  }
}
