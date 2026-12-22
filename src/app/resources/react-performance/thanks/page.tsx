import { ThanksPage } from "@/components/ResourcePage";
import { resourcePages } from "@/lib/resources";

export const metadata = { title: "Request received", robots: { index: false } };

export default function Page() {
  return <ThanksPage resource={resourcePages["react-performance"]} tip="Reply with a Lighthouse report or a slow route and I’ll tell you what I’d fix first." />;
}
