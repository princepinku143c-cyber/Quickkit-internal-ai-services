import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const manifest = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
const lock = JSON.parse(await readFile(new URL("../package-lock.json", import.meta.url), "utf8"));
const nestedManifest = JSON.parse(await readFile(new URL("../quickkit-automation-agent-main/package.json", import.meta.url), "utf8"));
const nestedLock = JSON.parse(await readFile(new URL("../quickkit-automation-agent-main/package-lock.json", import.meta.url), "utf8"));

const approvals = manifest.allowScripts ?? {};
assert.deepEqual(
  approvals,
  {
    "@google/genai@1.52.0": true,
    "protobufjs@7.6.6": true,
  },
  "Only the reviewed no-op @google/genai preinstall and read-only protobufjs@7.6.6 compatibility check may be approved, pinned to exact locked versions.",
);

const genai = lock.packages?.["node_modules/@google/genai"];
assert.equal(genai?.version, "1.52.0");
assert.equal(genai?.hasInstallScript, true);
assert.match(genai?.resolved ?? "", /^https:\/\/registry\.npmjs\.org\/@google\/genai\/-/);
assert.match(genai?.integrity ?? "", /^sha512-/);

// Reviewed upstream protobufjs v7.6.6 scripts/postinstall.js (blob bf4ff454c2d4cf85eae741a36d14c1420ddd9774):
// it reads package metadata and may print a compatibility warning to stderr; it performs no network access or file writes.
const protobufjs = lock.packages?.["node_modules/protobufjs"];
assert.equal(protobufjs?.version, "7.6.6");
assert.equal(protobufjs?.hasInstallScript, true);
assert.match(protobufjs?.resolved ?? "", /^https:\/\/registry\\.npmjs\\.org\\/protobufjs\\/-/);
assert.match(protobufjs?.integrity ?? "", /^sha512-/);

for (const packageName of ["@firebase/util", "esbuild"]) {
  assert.ok(
    !Object.keys(approvals).some((entry) => entry === packageName || entry.startsWith(packageName + "@")),
    `${packageName} must remain unapproved until its install script is reviewed.`,
  );
}


const nestedApprovals = nestedManifest.allowScripts ?? {};
assert.deepEqual(
  nestedApprovals,
  {},
  "The nested automation app must not approve install scripts until each exact package version is separately reviewed.",
);

const unapprovedScriptPackages = {
  "@firebase/util": "1.15.3",
  esbuild: "0.25.12",
  fsevents: "2.3.3",
};

for (const [packageName, version] of Object.entries(unapprovedScriptPackages)) {
  for (const [scope, packageLock, scopeApprovals] of [
    ["root", lock, approvals],
    ["nested", nestedLock, nestedApprovals],
  ]) {
    const entry = packageLock.packages?.[`node_modules/${packageName}`];
    assert.equal(entry?.version, version, `${scope} ${packageName} must remain pinned to the reviewed version.`);
    assert.equal(entry?.hasInstallScript, true, `${scope} ${packageName} install-script metadata must remain visible.`);
    assert.ok(
      !Object.keys(scopeApprovals).some((approval) => approval === packageName || approval.startsWith(packageName + "@")),
      `${scope} ${packageName} must remain unapproved until its exact install script is reviewed.`,
    );
  }
}


const nestedProtobufjs = nestedLock.packages?.["node_modules/protobufjs"];
assert.equal(nestedProtobufjs?.version, "7.6.6");
assert.equal(nestedProtobufjs?.hasInstallScript, true);
assert.ok(
  !Object.keys(nestedApprovals).some((approval) => approval === "protobufjs" || approval.startsWith("protobufjs@")),
  "The nested app must keep protobufjs unapproved because its install path uses --ignore-scripts.",
);

const deploymentWorkflow = await readFile(
  new URL("../.github/workflows/deploy.yml", import.meta.url),
  "utf8",
);
const auditStart = deploymentWorkflow.indexOf("- name: Audit isolated Firestore emulator tooling");
const installStart = deploymentWorkflow.indexOf("- name: Install Firestore emulator test tooling", auditStart);
const firestoreAuditBlock = auditStart >= 0 && installStart > auditStart
  ? deploymentWorkflow.slice(auditStart, installStart)
  : "";

assert.ok(
  firestoreAuditBlock,
  "The isolated Firestore tooling audit step must remain present.",
);
assert.ok(
  firestoreAuditBlock.includes('audit_dir="$(mktemp -d)"'),
  "The tooling audit must use a fresh temporary directory.",
);
assert.ok(
  firestoreAuditBlock.includes(`trap 'rm -rf "$audit_dir"' EXIT`),
  "The temporary tooling directory must be removed when the step exits.",
);
assert.ok(
  firestoreAuditBlock.includes('npm install --prefix "$audit_dir" --package-lock-only --ignore-scripts'),
  "The audit manifest and lockfile must be created in the temporary directory without install scripts.",
);
assert.ok(
  firestoreAuditBlock.includes('npm audit fix --prefix "$audit_dir" --package-lock-only --ignore-scripts'),
  "Semver-safe remediation must stay limited to the temporary lockfile and skip install scripts.",
);
function hasForceUpgradeFlag(block) {
  return block.split(/\r?\n/).some((line) => {
    const trimmed = line.trimStart();
    return !trimmed.startsWith("#")
      && /(?:^|[\s;&|])--force(?=$|[\s;&|=\\\\])/.test(line);
  });
}

for (const [label, command, expected] of [
  ["bare force flag", "npm audit fix --force", true],
  ["explicit true force flag", "npm audit fix --force=true", true],
  ["tab-separated force flag", "npm audit fix\t--force --audit-level=high", true],
  ["semicolon-terminated force flag", "npm audit fix --force; then", true],
  ["commented force example", "# npm audit fix --force", false],
  ["different git flag", "git push --force-with-lease", false],
  ["explicit false value (still prohibited by policy)", "npm audit fix --force=false", true],
]) {
  assert.equal(hasForceUpgradeFlag(command), expected, label);
}

assert.ok(
  !hasForceUpgradeFlag(firestoreAuditBlock),
  "The isolated tooling audit must never pass a force-upgrade flag.",
);
assert.ok(
  firestoreAuditBlock.includes('npm audit --prefix "$audit_dir" --json'),
  "The final audit must inspect the temporary lockfile.",
);
assert.ok(
  firestoreAuditBlock.includes("summary.high") && firestoreAuditBlock.includes("summary.critical"),
  "The final audit must enforce both high and critical severity gates.",
);

assert.ok(
  deploymentWorkflow.slice(installStart).includes("npm install --ignore-scripts"),
  "The actual Firestore emulator tooling install must continue to skip package install scripts.",
);

console.log("Root dependency install-script approval policy tests passed.");
