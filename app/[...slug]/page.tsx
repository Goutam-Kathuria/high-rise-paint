import { pages } from "../data";
import { Content, meta } from "../content";
export const dynamicParams = false;
export function generateStaticParams() {
  return pages.slice(1).map((p) => ({ slug: p[0].split("/").filter(Boolean) }));
}
type Props = { params: Promise<{ slug: string[] }> };
async function path({ params }: Props) {
  return "/" + (await params).slug.join("/") + "/";
}
export async function generateMetadata(props: Props) {
  return meta(await path(props));
}
export default async function Page(props: Props) {
  return <Content u={await path(props)} />;
}
