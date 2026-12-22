import { ThanksPage } from "@/components/ResourcePage";
import { resourcePages } from "@/lib/resources";

export const metadata = { title: "Request received", robots: { index: false } };

export default function Page() {
  return <ThanksPage resource={resourcePages["ai-architecture-blueprint"]} tip="Reply to it if you want feedback on your architecture." />;
}
