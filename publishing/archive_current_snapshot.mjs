import { access, cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const cockpitRoot = path.resolve(import.meta.dirname, "..");
const currentDir = path.join(cockpitRoot, "content", "current");
const snapshotsDir = path.join(cockpitRoot, "content", "snapshots");

function slugify(value) {
  return String(value || "untagged")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 90) || "untagged";
}

async function exists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

function getArgValue(name) {
  const prefix = `--${name}=`;
  const match = process.argv.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : null;
}

const manifestPath = path.join(currentDir, "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const today = new Date().toISOString().slice(0, 10);
const snapshotDate = getArgValue("date") || manifest.last_updated || today;
const releaseTag = getArgValue("release-tag") || manifest.release_tag;
const reason = getArgValue("reason") || "Archive current cockpit content before overwrite.";
const force = process.argv.includes("--force");
const snapshotName = `${snapshotDate}_${slugify(releaseTag)}`;
const snapshotDir = path.join(snapshotsDir, snapshotName);

if (await exists(snapshotDir)) {
  if (!force) {
    console.error(`Snapshot already exists: ${path.relative(cockpitRoot, snapshotDir)}`);
    console.error("Use --force only if Lei has approved replacing this archive.");
    process.exit(1);
  }
}

await mkdir(snapshotsDir, { recursive: true });
await cp(currentDir, snapshotDir, {
  recursive: true,
  force,
  errorOnExist: !force
});

const archiveRecord = {
  schema_version: "1.0.0",
  archive_type: "cockpit_current_snapshot",
  archived_at: new Date().toISOString(),
  archive_reason: reason,
  snapshot_name: snapshotName,
  source_directory: "content/current",
  archived_release_tag: manifest.release_tag,
  archived_release_status: manifest.release_status,
  archived_source_date: manifest.source_date,
  archived_last_updated: manifest.last_updated,
  archived_update_type: manifest.update_type
};

await writeFile(
  path.join(snapshotDir, "snapshot_archive.json"),
  `${JSON.stringify(archiveRecord, null, 2)}\n`,
  "utf8"
);

console.log(`Archived current cockpit content to content/snapshots/${snapshotName}`);
