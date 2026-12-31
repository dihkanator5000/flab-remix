const reviewModules = import.meta.glob<string>("../content/reviews/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const postModules = import.meta.glob<string>("../content/posts/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

function pick(modules: Record<string, string>, slug: string): string {
  const key = Object.keys(modules).find((k) => k.endsWith("/" + slug + ".md"));
  return key ? modules[key] : "";
}

export function reviewBody(slug: string): string {
  return pick(reviewModules as unknown as Record<string, string>, slug);
}

export function postBody(slug: string): string {
  return pick(postModules as unknown as Record<string, string>, slug);
}
