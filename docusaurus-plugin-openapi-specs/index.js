const fs = require("fs");
const path = require("path");
const {
  createInfoPageMD,
} = require("docusaurus-plugin-openapi-docs/lib/markdown");

const SPECS_DIR = "openapi-specs";
const PUBLISH_EXTENSIONS = new Set([
  ".yaml",
  ".yml",
  ".json",
  ".md",
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".svg",
  ".webp",
]);
const SPEC_EXTENSIONS = new Set([".yaml", ".yml", ".json"]);

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (PUBLISH_EXTENSIONS.has(path.extname(entry.name).toLowerCase()))
      files.push(full);
  }
  return files;
}

function hasExternalRef(node) {
  if (!node || typeof node !== "object") return false;
  if (Array.isArray(node)) return node.some(hasExternalRef);
  return Object.entries(node).some(([key, value]) =>
    key === "$ref" && typeof value === "string"
      ? !value.startsWith("#")
      : hasExternalRef(value)
  );
}

function toUrlPath(rel) {
  return rel.split(path.sep).map(encodeURIComponent).join("/");
}

function bundledName(rel) {
  const ext = path.extname(rel);
  return `${rel.slice(0, -ext.length)}.bundled${ext}`;
}

async function scanSpecs(siteDir) {
  const { parseYaml } = await import("@redocly/openapi-core");
  const root = path.join(siteDir, SPECS_DIR);
  const files = walk(root);
  const specs = [];
  for (const file of files) {
    const ext = path.extname(file).toLowerCase();
    if (!SPEC_EXTENSIONS.has(ext)) continue;
    let doc;
    try {
      const text = fs.readFileSync(file, "utf8");
      doc = ext === ".json" ? JSON.parse(text) : parseYaml(text);
    } catch {
      continue;
    }
    if (!doc || typeof doc !== "object" || !(doc.openapi || doc.swagger))
      continue;
    const rel = path.relative(root, file);
    const external = hasExternalRef(doc);
    specs.push({
      file,
      rel,
      title: doc.info?.title,
      version: doc.info?.version,
      external,
      downloadRel: external ? bundledName(rel) : rel,
    });
  }
  return { root, files, specs };
}

function specsForPath(specs, specPath) {
  const stat = fs.statSync(specPath, { throwIfNoEntry: false });
  if (!stat) return [];
  if (stat.isFile()) return specs.filter((spec) => spec.file === specPath);
  return specs.filter(
    (spec) =>
      path.dirname(spec.file) === specPath &&
      !path.basename(spec.file).includes("_category_")
  );
}

const isUrl = (specPath) => /^https?:\/\//.test(specPath);

function configEntries(openapiConfig) {
  return Object.values(openapiConfig ?? {}).flatMap((options) => [
    options,
    ...Object.values(options.versions ?? {}),
  ]);
}

// Specs that an openapi-docs config entry builds pages from, and so link to a
// download.
function configuredSpecs(openapiConfig, specs, siteDir) {
  return new Set(
    configEntries(openapiConfig).flatMap(({ specPath }) =>
      specPath && !isUrl(specPath)
        ? specsForPath(specs, path.resolve(siteDir, specPath))
        : []
    )
  );
}

const infoKey = (title, version) => `${title}\u0000${version}`;

// Sets downloadUrl when specPath holds one spec; returns the specs of a
// multi-spec directory so the info page generator can match them by title.
function assignDownloadUrl(options, specs, siteDir, urlFor) {
  const { specPath } = options;
  if (!specPath || isUrl(specPath) || options.downloadUrl) return [];
  const absPath = path.resolve(siteDir, specPath);
  const stat = fs.statSync(absPath, { throwIfNoEntry: false });
  if (!stat) return [];
  const staticRel = path.relative(path.join(siteDir, "static"), absPath);
  if (!staticRel.startsWith("..") && stat.isFile()) {
    options.downloadUrl = urlFor({ staticRel });
    return [];
  }
  const candidates = specsForPath(specs, absPath);
  if (candidates.length === 1) {
    options.downloadUrl = urlFor(candidates[0]);
    return [];
  }
  return candidates;
}

async function withSpecDownloads(openapiConfig, { siteDir, baseUrl }) {
  const { specs } = await scanSpecs(siteDir);
  const urlFor = (spec) =>
    spec.staticRel
      ? `${baseUrl}${toUrlPath(spec.staticRel)}`
      : `${baseUrl}${SPECS_DIR}/${toUrlPath(spec.downloadRel)}`;
  for (const options of Object.values(openapiConfig)) {
    const unmatched = [
      ...Object.values(options.versions ?? {}),
      options,
    ].flatMap((entry) => assignDownloadUrl(entry, specs, siteDir, urlFor));
    if (unmatched.length === 0) continue;
    const lookup = new Map();
    for (const spec of unmatched) {
      const key = infoKey(spec.title, spec.version);
      lookup.set(key, lookup.has(key) ? undefined : urlFor(spec));
    }
    const generate =
      options.markdownGenerators?.createInfoPageMD ?? createInfoPageMD;
    options.markdownGenerators = {
      ...options.markdownGenerators,
      createInfoPageMD: (pageData) =>
        generate({
          ...pageData,
          downloadUrl:
            pageData.downloadUrl ??
            lookup.get(infoKey(pageData.info?.title, pageData.info?.version)),
        }),
    };
  }
  return openapiConfig;
}

module.exports = function openapiSpecsPlugin(context) {
  return {
    name: "docusaurus-plugin-openapi-specs",
    async postBuild({ outDir }) {
      const { bundle, createConfig, stringifyYaml } =
        await import("@redocly/openapi-core");
      const { root, files, specs } = await scanSpecs(context.siteDir);
      const target = path.join(outDir, SPECS_DIR);
      fs.rmSync(target, { recursive: true, force: true });
      for (const file of files) {
        const dest = path.join(target, path.relative(root, file));
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(file, dest);
      }
      const config = await createConfig({});
      const openapiPlugin = context.siteConfig.plugins.find(
        (plugin) =>
          Array.isArray(plugin) &&
          plugin[0] === "docusaurus-plugin-openapi-docs"
      );
      const configured = configuredSpecs(
        openapiPlugin?.[1]?.config,
        specs,
        context.siteDir
      );
      const toBundle = specs.filter(
        (spec) => spec.external && configured.has(spec)
      );
      let bundled = 0;
      for (const spec of toBundle) {
        try {
          const { bundle: result, problems } = await bundle({
            ref: spec.file,
            config,
          });
          const errors = problems.filter((p) => p.severity === "error");
          if (errors.length > 0) {
            console.warn(
              `[openapi-specs] ${spec.rel}: ${errors.length} unresolved $ref(s), first: ${errors[0].message}`
            );
          }
          const content =
            path.extname(spec.rel) === ".json"
              ? JSON.stringify(result.parsed, null, 2)
              : stringifyYaml(result.parsed);
          fs.writeFileSync(path.join(target, spec.downloadRel), content);
          bundled++;
        } catch (err) {
          console.warn(
            `[openapi-specs] ${spec.rel}: bundle failed, skipped: ${err.message}`
          );
        }
      }
      console.log(
        `[openapi-specs] Published ${files.length} files and ${bundled} of ${toBundle.length} bundled specs to /${SPECS_DIR}/`
      );
    },
  };
};

module.exports.withSpecDownloads = withSpecDownloads;
