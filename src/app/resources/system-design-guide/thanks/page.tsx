import { ThanksPage } from "@/components/ResourcePage";
import { resourcePages } from "@/lib/resources";

export const metadata = { title: "Request received", robots: { index: false } };

export default function Page() {
  return <ThanksPage resource={resourcePages["system-design-guide"]} tip="Reply with the role you’re targeting and I’ll suggest the best practice path." />;
}
