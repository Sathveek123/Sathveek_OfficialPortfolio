import { ResourcePage } from "@/components/ResourcePage";
import { resourcePages } from "@/lib/resources";

const resource = resourcePages["trading-bot-framework"];

export const metadata = { title: resource.title, description: resource.subtitle };

export default function Page() {
  return <ResourcePage resource={resource} />;
}
