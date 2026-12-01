import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const rootManifest = JSON.parse(await readFile(
  new URL("../package.json", import.meta.url),
  "utf8",
));
const rootLock = JSON.parse(await readFile(
  new URL("../package-lock.json", import.meta.url),
  "utf8",
));
const nestedManifest = JSON.parse(await readFile(
  new URL("../quickkit-automation-agent-main/package.json", import.meta.url),
  "utf8",
));
const nestedLock = JSON.parse(await readFile(
  new URL("../quickkit-automation-agent-main/package-lock.json", import.meta.url),
  "utf8",
));

assert.equal(rootLock.lockfileVersion, 3);
assert.deepEqual(rootLock.packages?.[""]?.dependencies, rootManifest.dependencies);
assert.deepEqual(rootLock.packages?.[""]?.devDependencies, rootManifest.devDependencies);

assert.equal(nestedLock.lockfileVersion, 3);
assert.equal(nestedManifest.overrides?.["@grpc/grpc-js"], "^1.14.6");
assert.deepEqual(nestedLock.packages?.[""]?.dependencies, nestedManifest.dependencies);
assert.deepEqual(nestedLock.packages?.[""]?.devDependencies, nestedManifest.devDependencies);

const remediationWorkflow = await readFile(
  new URL("../.github/workflows/nested-dependency-remediation-preview.yml", import.meta.url),
  "utf8",
);
assert.ok(
  remediationWorkflow.includes("npm audit fix --package-lock-only --ignore-scripts --no-fund --no-progress"),
  "the remediation workflow must use non-force, script-disabled lockfile fixes",
);
assert.ok(
  remediationWorkflow.includes("npm audit fix --prefix quickkit-automation-agent-main --package-lock-only --ignore-scripts --no-fund --no-progress"),
  "the remediation workflow must apply the same safe policy to the nested app",
);
assert.ok(
  remediationWorkflow.includes("ROOT_AUDIT_FIX_OUTCOME")
    && remediationWorkflow.includes("NESTED_AUDIT_FIX_OUTCOME")
    && remediationWorkflow.includes("Object.values(summary).some(value => typeof value === 'number' && value > 0)"),
  "the remediation workflow must refuse commits if either audit fails or any advisory remains",
);
assert.ok(
  remediationWorkflow.includes("git diff --exit-code -- package.json quickkit-automation-agent-main/package.json"),
  "the remediation workflow must keep both package manifests unchanged",
);
assert.ok(
  remediationWorkflow.includes("git add package-lock.json quickkit-automation-agent-main/package-lock.json"),
  "the remediation workflow must commit only the two reviewed lockfiles",
);
assert.ok(
  remediationWorkflow.includes("if: ${{ always() && !cancelled() }}"),
  "the remediation workflow must not commit after a cancelled run",
);

function compareVersions(actual, minimum) {
  const parse = (value) => value.split(".").map((part) => Number.parseInt(part, 10));
  const a = parse(actual);
  const b = parse(minimum);
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
    const delta = (a[i] || 0) - (b[i] || 0);
    if (delta !== 0) return delta;
  }
  return 0;
}

const rootPatchedMinimums = {
  "react-router": "7.18.5",
  "react-router-dom": "7.18.5",
};
for (const [name, minimum] of Object.entries(rootPatchedMinimums)) {
  const actual = rootLock.packages?.[`node_modules/${name}`]?.version;
  assert.equal(typeof actual, "string", `Missing root locked package: ${name}`);
  assert.ok(
    compareVersions(actual, minimum) >= 0,
    `${name} must be at least ${minimum}; found ${actual}`,
  );
}

const nestedPatchedMinimums = {
  "@grpc/grpc-js": "1.14.6",
  axios: "1.19.1",
  protobufjs: "7.6.5",
  "proxy-addr": "2.0.8",
  "websocket-driver": "0.7.5",
  "react-router": "7.14.2",
  vite: "6.4.4",
  qs: "6.17.1",
  "cross-spawn": "7.0.7",
};
for (const [name, minimum] of Object.entries(nestedPatchedMinimums)) {
  const actual = nestedLock.packages?.[`node_modules/${name}`]?.version;
  assert.equal(typeof actual, "string", `Missing nested locked package: ${name}`);
  assert.ok(
    compareVersions(actual, minimum) >= 0,
    `${name} must be at least ${minimum}; found ${actual}`,
  );
}

console.log("Root and nested dependency lockfile security regression tests passed.");
