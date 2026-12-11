const fs = require("fs");
const path = require("path");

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

const isUrl = (ref) => /^[a-z][a-z0-9+.-]*:/i.test(ref);
const extOf = (file) => path.extname(file).toLowerCase();

function walk(dir) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(full));
    else if (SPEC_EXTENSIONS.has(extOf(entry.name))) files.push(full);
  }
  return files;
}

function collectRefs(node, refs = []) {
  if (!node || typeof node !== "object") return refs;
  if (Array.isArray(node)) {
    node.forEach((item) => collectRefs(item, refs));
    return refs;
  }
  for (const [key, value] of Object.entries(node)) {
    if (key === "$ref" && typeof value === "string") refs.push(value);
    else collectRefs(value, refs);
  }
  return refs;
}

function markdownLinks(text) {
  return [...text.matchAll(/\]\(\s*<?([^)\s>]+)|\bsrc=["']([^"']+)["']/g)].map(
    (match) => match[1] ?? match[2]
  );
}

// Resolves a local reference to an existing file inside root, or null.
function resolveLocal(fromFile, ref, root) {
  const target = ref.split(/[#?]/)[0];
  if (!target || isUrl(target) || target.startsWith("/")) return null;
  let abs;
  try {
    abs = path.resolve(path.dirname(fromFile), decodeURIComponent(target));
  } catch {
    return null;
  }
  if (!abs.startsWith(root + path.sep)) return null;
  return fs.statSync(abs, { throwIfNoEntry: false })?.isFile() ? abs : null;
}

function toUrlPath(rel) {
  return rel.split(path.sep).map(encodeURIComponent).join("/");
}

function bundledName(rel) {
  const ext = path.extname(rel);
  return `${rel.slice(0, -ext.length)}.bundled${ext}`;
}

// Finds every OpenAPI/Swagger document under openapi-specs/ and the files they
// reach through local $refs and Markdown links. Only those files are published.
async function scanSpecs(siteDir) {
  const { parseYaml } = await import("@redocly/openapi-core");
  const root = path.join(siteDir, SPECS_DIR);
  const docs = new Map();
  const parse = (file) => {
    if (!docs.has(file)) {
      let doc = null;
      try {
        const text = fs.readFileSync(file, "utf8");
        doc = extOf(file) === ".json" ? JSON.parse(text) : parseYaml(text);
      } catch {}
      docs.set(file, doc);
    }
    return docs.get(file);
  };

  const specs = [];
  for (const file of walk(root)) {
    const doc = parse(file);
    if (!doc || typeof doc !== "object" || !(doc.openapi || doc.swagger))
      continue;
    const rel = path.relative(root, file);
    const external = collectRefs(doc).some((ref) => !ref.startsWith("#"));
    specs.push({
      file,
      rel,
      title: doc.info?.title,
      version: doc.info?.version,
      external,
      downloadRel: external ? bundledName(rel) : rel,
    });
  }

  const published = new Set(specs.map((spec) => spec.file));
  const queue = [...published];
  while (queue.length > 0) {
    const file = queue.pop();
    const refs = SPEC_EXTENSIONS.has(extOf(file))
      ? collectRefs(parse(file))
      : extOf(file) === ".md"
        ? markdownLinks(fs.readFileSync(file, "utf8"))
        : [];
    for (const ref of refs) {
      const target = resolveLocal(file, ref, root);
      if (target && !published.has(target)) {
        published.add(target);
        queue.push(target);
      }
    }
  }
  const files = [...published]
    .filter((file) => PUBLISH_EXTENSIONS.has(extOf(file)))
    .sort();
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

function openapiConfigOf(plugins) {
  const plugin = plugins.find(
    (entry) =>
      Array.isArray(entry) && entry[0] === "docusaurus-plugin-openapi-docs"
  );
  return plugin?.[1]?.config ?? {};
}

// Each openapi-docs config entry with the entries of its versions.
function entryGroups(openapiConfig) {
  return Object.values(openapiConfig).map((options) => [
    ...Object.values(options.versions ?? {}),
    options,
  ]);
}

// Specs that an openapi-docs config entry builds pages from, and so link to a
// download.
function configuredSpecs(openapiConfig, specs, siteDir) {
  return new Set(
    entryGroups(openapiConfig)
      .flat()
      .flatMap(({ specPath }) =>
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

async function withSpecDownloads(plugins, { siteDir, baseUrl }) {
  const { specs } = await scanSpecs(siteDir);
  const urlFor = (spec) =>
    spec.staticRel
      ? `${baseUrl}${toUrlPath(spec.staticRel)}`
      : `${baseUrl}${SPECS_DIR}/${toUrlPath(spec.downloadRel)}`;
  for (const group of entryGroups(openapiConfigOf(plugins))) {
    const options = group[group.length - 1];
    const unmatched = group.flatMap((entry) =>
      assignDownloadUrl(entry, specs, siteDir, urlFor)
    );
    if (unmatched.length === 0) continue;
    const lookup = new Map();
    for (const spec of unmatched) {
      const key = infoKey(spec.title, spec.version);
      lookup.set(key, lookup.has(key) ? undefined : urlFor(spec));
    }
    const urlForPage = (pageData) => {
      const info = pageData.info ?? pageData.api?.info;
      return (
        pageData.downloadUrl ?? lookup.get(infoKey(info?.title, info?.version))
      );
    };
    const generators = { ...options.markdownGenerators };
    const wrap = (name, toArgs) => (pageData, parseMarkdown) => {
      const downloadUrl = urlForPage(pageData);
      // The plugin renders front matter from this object after the generator
      // runs, so the markdown export menu also gets the per-file spec link.
      if (
        downloadUrl &&
        pageData.frontMatter?.markdown_export &&
        !pageData.frontMatter.download_url
      ) {
        pageData.frontMatter.download_url = downloadUrl;
      }
      const generate =
        generators[name] ??
        require("docusaurus-plugin-openapi-docs/lib/markdown")[name];
      return generate(toArgs(pageData, downloadUrl), parseMarkdown);
    };
    options.markdownGenerators = {
      ...generators,
      createInfoPageMD: wrap("createInfoPageMD", (pageData, downloadUrl) => ({
        ...pageData,
        downloadUrl,
      })),
      createApiPageMD: wrap("createApiPageMD", (pageData) => pageData),
    };
  }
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
      const configured = configuredSpecs(
        openapiConfigOf(context.siteConfig.plugins),
        specs,
        context.siteDir
      );
      const toBundle = specs.filter(
        (spec) => spec.external && configured.has(spec)
      );
      let bundled = 0;
      for (const spec of toBundle) {
        const dest = path.join(target, spec.downloadRel);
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
            extOf(spec.rel) === ".json"
              ? JSON.stringify(result.parsed, null, 2)
              : stringifyYaml(result.parsed);
          fs.writeFileSync(dest, content);
          bundled++;
        } catch (err) {
          console.warn(
            `[openapi-specs] ${spec.rel}: bundle failed, published the source spec instead: ${err.message}`
          );
          fs.copyFileSync(spec.file, dest);
        }
      }
      console.log(
        `[openapi-specs] Published ${files.length} files and ${bundled} of ${toBundle.length} bundled specs to /${SPECS_DIR}/`
      );
    },
  };
};

module.exports.withSpecDownloads = withSpecDownloads;
