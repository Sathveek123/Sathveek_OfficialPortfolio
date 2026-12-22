import { ResourcePage } from "@/components/ResourcePage";
import { resourcePages } from "@/lib/resources";

const resource = resourcePages["react-performance"];

export const metadata = { title: resource.title, description: resource.subtitle };

export default function Page() {
  return <ResourcePage resource={resource} />;
}
