import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { getMissingFirebaseClientConfig, isFirebaseClientConfigComplete } from "../lib/firebaseConfig.js";
import { QUICKKITAI_PRODUCTION_FIREBASE_PROJECT_ID, QUICKKITAI_VERCEL_PROJECT_ID, validateFirebaseBuildEnvironment } from "../scripts/validate-firebase-build-env.mjs";

const completeClientConfig = {
  apiKey: "test-api-key",
  authDomain: "quickkitai-test.firebaseapp.com",
  projectId: "demo-quickkitai",
  appId: "1:1234567890:web:test",
};

// Auth/Firestore startup requires all four identity fields; optional telemetry
// and storage fields must not accidentally disable an otherwise valid client.
assert.deepEqual(getMissingFirebaseClientConfig(completeClientConfig), []);
assert.equal(isFirebaseClientConfigComplete(completeClientConfig), true);
assert.equal(
  isFirebaseClientConfigComplete({
    ...completeClientConfig,
    storageBucket: undefined,
    messagingSenderId: undefined,
    measurementId: undefined,
  }),
  true,
);

for (const requiredKey of ["apiKey", "authDomain", "projectId", "appId"]) {
  const incompleteConfig = { ...completeClientConfig, [requiredKey]: "   " };
  assert.ok(getMissingFirebaseClientConfig(incompleteConfig).includes(requiredKey));
  assert.equal(isFirebaseClientConfigComplete(incompleteConfig), false);
}

assert.deepEqual(
  getMissingFirebaseClientConfig(null),
  ["apiKey", "authDomain", "projectId", "appId"],
);

// Vercel Preview/Production builds must fail closed when the browser and Admin
// SDKs differ; Preview must also be isolated from the approved Production project.
assert.deepEqual(validateFirebaseBuildEnvironment({}), { skipped: true, reason: "not-a-vercel-preview-or-production-build" });
assert.deepEqual(
  validateFirebaseBuildEnvironment({ VERCEL_ENV: "development" }),
  { skipped: true, reason: "not-a-vercel-preview-or-production-build" },
);
for (const environment of ["preview", "production"]) {
  const matchingConfig = {
    VERCEL: "1",
    VERCEL_ENV: environment,
    VERCEL_PROJECT_ID: QUICKKITAI_VERCEL_PROJECT_ID,
    VITE_FIREBASE_PROJECT_ID: environment === "production" ? QUICKKITAI_PRODUCTION_FIREBASE_PROJECT_ID : "demo-quickkitai-staging",
    FIREBASE_PROJECT_ID: environment === "production" ? QUICKKITAI_PRODUCTION_FIREBASE_PROJECT_ID : "demo-quickkitai-staging",
  };
  assert.deepEqual(validateFirebaseBuildEnvironment(matchingConfig), {
    skipped: false,
    environment,
  });
  assert.throws(
    () => validateFirebaseBuildEnvironment({ ...matchingConfig, FIREBASE_PROJECT_ID: "" }),
    /both VITE_FIREBASE_PROJECT_ID and FIREBASE_PROJECT_ID are required/,
  );
  assert.throws(
    () => validateFirebaseBuildEnvironment({ ...matchingConfig, VITE_FIREBASE_PROJECT_ID: "" }),
    /both VITE_FIREBASE_PROJECT_ID and FIREBASE_PROJECT_ID are required/,
  );
  assert.throws(
    () => validateFirebaseBuildEnvironment({ ...matchingConfig, FIREBASE_PROJECT_ID: "different-project" }),
    /must match for the Vercel deployment/,
  );
  if (environment === "preview") {
    const productionTargetedPreview = {
      ...matchingConfig,
      VITE_FIREBASE_PROJECT_ID: QUICKKITAI_PRODUCTION_FIREBASE_PROJECT_ID,
      FIREBASE_PROJECT_ID: QUICKKITAI_PRODUCTION_FIREBASE_PROJECT_ID,
    };
    assert.throws(
      () => validateFirebaseBuildEnvironment(productionTargetedPreview),
      /dedicated staging Firebase project/,
    );
  } else {
    const unexpectedProductionProject = {
      ...matchingConfig,
      VITE_FIREBASE_PROJECT_ID: "unexpected-production-project",
      FIREBASE_PROJECT_ID: "unexpected-production-project",
    };
    assert.throws(
      () => validateFirebaseBuildEnvironment(unexpectedProductionProject),
      /approved Firebase project/,
    );
  }
}
assert.deepEqual(
  validateFirebaseBuildEnvironment({
    VERCEL: "1",
    VERCEL_ENV: "preview",
    VERCEL_PROJECT_ID: "prj_other_vercel_project",
  }),
  { skipped: true, reason: "not-quickkitai-project" },
);
assert.deepEqual(
  validateFirebaseBuildEnvironment({
    VERCEL: "1",
    VERCEL_ENV: "preview",
    VERCEL_URL: "proud-chandrasekhar-preview.vercel.app",
  }),
  { skipped: true, reason: "project-scope-unavailable" },
);
assert.throws(
  () => validateFirebaseBuildEnvironment({
    VERCEL: "1",
    VERCEL_ENV: "preview",
    VERCEL_URL: "quickkit-internal-ai-services-preview.vercel.app",
  }),
  /VERCEL_PROJECT_ID is required to safely scope/,
);
assert.throws(
  () => validateFirebaseBuildEnvironment({ VERCEL: "1" }),
  /VERCEL_ENV must be preview or production/,
);
const rootPackage = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
assert.match(rootPackage.scripts?.build ?? "", /validate-firebase-build-env\.mjs/);

const rootConfigPath = fileURLToPath(new URL("../firebase.json", import.meta.url));
const nestedConfigPath = fileURLToPath(new URL("../quickkit-automation-agent-main/firebase.json", import.meta.url));

const [rootConfig, nestedConfig] = await Promise.all([
  readFile(rootConfigPath, "utf8").then(JSON.parse),
  readFile(nestedConfigPath, "utf8").then(JSON.parse),
]);

assert.equal(rootConfig.firestore?.rules, "firestore.rules", "Root Firebase config must use its own Firestore rules file.");
assert.equal(nestedConfig.firestore?.rules, "firestore.rules", "Nested automation config must use its own Firestore rules file.");
assert.equal(nestedConfig.firestore?.indexes, "firestore.indexes.json", "Nested automation config must use its own composite indexes file.");
assert.equal(rootConfig.emulators?.firestore?.port, 8080, "Root Firestore Emulator port must match the CI test setup.");

const rootRulesPath = resolve(dirname(rootConfigPath), rootConfig.firestore.rules);
const nestedRulesPath = resolve(dirname(nestedConfigPath), nestedConfig.firestore.rules);
const nestedIndexesPath = resolve(dirname(nestedConfigPath), nestedConfig.firestore.indexes);

assert.notEqual(rootRulesPath, nestedRulesPath, "Root and nested applications must not resolve to the same Firestore rules file.");
await Promise.all([access(rootRulesPath), access(nestedRulesPath), access(nestedIndexesPath)]);

const nestedIndexes = JSON.parse(await readFile(nestedIndexesPath, "utf8"));
assert.ok(Array.isArray(nestedIndexes.indexes), "Nested Firestore indexes must contain an indexes array.");
assert.ok(Array.isArray(nestedIndexes.fieldOverrides), "Nested Firestore indexes must contain a fieldOverrides array.");

// Neither Firebase project commits a default CLI alias. This keeps clean checkouts
// from silently targeting a remembered project: deployment commands must pass
// an explicit --project value for the intended environment.
const projectAliasPaths = [
  resolve(dirname(rootConfigPath), ".firebaserc"),
  resolve(dirname(nestedConfigPath), ".firebaserc"),
];
for (const aliasPath of projectAliasPaths) {
  await assert.rejects(
    access(aliasPath),
    (error) => error?.code === "ENOENT",
    `Firebase project aliases must remain uncommitted; use an explicit --project target (${aliasPath}).`,
  );
}

// The nested application contains unfinished worker source files, but it has
// no deployable Firebase Functions codebase yet. Keep that state explicit:
// registering Functions before a reviewed package manifest and entrypoint
// exist could accidentally expose unfinished payment/worker code to deployment.
assert.equal(
  nestedConfig.functions,
  undefined,
  "Nested Firebase Functions must remain unregistered until the worker is implemented and reviewed.",
);
const nestedFunctionsDir = resolve(dirname(nestedConfigPath), "functions");
for (const entrypoint of ["package.json", "index.js", "index.ts"]) {
  await assert.rejects(
    access(resolve(nestedFunctionsDir, entrypoint)),
    (error) => error?.code === "ENOENT",
    `Nested Firebase Functions must not be deployable without an explicit reviewed entrypoint (${entrypoint}).`,
  );
}

console.log("PASS: Firebase client/Admin binding and Preview/Production project separation are enforced; root/nested rules, indexes, emulator port, project aliases and Functions deployment boundaries are valid.");
