export function isAdminAppBoundToProject(existingProjectId, configuredProjectId) {
  const expectedProjectId = typeof configuredProjectId === "string"
    ? configuredProjectId.trim()
    : "";
  // Without an explicit target, an existing Admin app cannot be proven to
  // belong to this deployment. Never reuse an unbound or unknown project.
  if (!expectedProjectId) return false;
  return typeof existingProjectId === "string"
    && existingProjectId.trim() === expectedProjectId;
}

export function selectAdminAppForProject(apps, configuredProjectId) {
  const existingApps = Array.isArray(apps) ? apps : [];
  const expectedProjectId = typeof configuredProjectId === "string"
    ? configuredProjectId.trim()
    : "";
  const app = expectedProjectId
    ? existingApps.find((candidate) => (
      isAdminAppBoundToProject(candidate?.options?.projectId, expectedProjectId)
    )) || null
    : null;

  return {
    app,
    // Missing project binding is itself a block when an app already exists:
    // reusing it could silently connect this API to an unintended Firebase project.
    blocked: existingApps.length > 0 && (!expectedProjectId || !app),
  };
}
