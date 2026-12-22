import { ThanksPage } from "@/components/ResourcePage";
import { resourcePages } from "@/lib/resources";

export const metadata = { title: "Request received", robots: { index: false } };

export default function Page() {
  return <ThanksPage resource={resourcePages["trading-bot-framework"]} tip="Reply with your current stack and I’ll suggest the top three places to harden your system." />;
}
