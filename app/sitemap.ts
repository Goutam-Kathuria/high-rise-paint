import { base, pages } from "./data";
export const dynamic = "force-static";
export default function sitemap() {
  return pages.map((p) => ({ url: base + p[0] }));
}
