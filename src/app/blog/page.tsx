import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { PageShell } from "@/components/PageShell";
import { blogPosts } from "@/lib/blog";

export const metadata = {
  title: "Blog",
  description: "Short notes on AI systems, automation and trading logic by Sathveek Nalla.",
};

export default function BlogIndexPage() {
  return (
    <PageShell
      title="Blog"
      subtitle="Short notes on systems, automation, trading logic and building products that scale."
      crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      form="wave"
    >
      <BlogIndexClient posts={blogPosts} />
    </PageShell>
  );
}
