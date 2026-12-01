import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Validate the Firebase project binding before a Vercel build.
 *
 * This checks that the browser SDK and Admin SDK in one deployment point at
 * the same project. It does not certify that Preview and Production use
 * separate projects; that remains an environment-configuration requirement.
 */
export function validateFirebaseBuildEnvironment(env = process.env) {
  const deploymentEnvironment = typeof env.VERCEL_ENV === "string"
    ? env.VERCEL_ENV.trim().toLowerCase()
    : "";
  const isVercelBuild = env.VERCEL === "1" || deploymentEnvironment.length > 0;

  if (!isVercelBuild || deploymentEnvironment === "development") {
    return { skipped: true };
  }
  if (!["preview", "production"].includes(deploymentEnvironment)) {
    throw new Error("VERCEL_ENV must be preview or production for a Vercel build.");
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
    console.log("SKIP: Firebase build binding validation only runs for Vercel Preview and Production builds.");
  } else {
    console.log(
      `PASS: Firebase client/Admin project binding is present and consistent for Vercel ${result.environment}.`,
    );
  }
}
