import Link from "next/link";
import { getPostsByTag, getAllTags } from "@/lib/posts";
import { ArrowLeft } from "lucide-react";

type Props = {
  params: Promise<{ tag: string }>;
};

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: tag,
  }));
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const posts = getPostsByTag(decodedTag);

  return (
    <main className="max-w-4xl mx-auto py-12 px-6">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm text-gray-500 hover:text-black mb-8 group transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Voltar para todos os posts
      </Link>

      <div className="mb-12">
        <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">Posts marcados com:</span>
        <h1 className="text-4xl font-bold mt-2">#{decodedTag}</h1>
      </div>

      {posts.length === 0 ? (
        <p className="text-gray-600">Nenhum post encontrado com esta tag.</p>
      ) : (
        <div className="grid gap-8">
          {posts.map((post) => (
            <article key={post.slug} className="border-b pb-8 border-gray-100 last:border-0">
              <Link href={`/blog/${post.slug}`} className="group">
                <span className="text-sm text-gray-500 mb-2 block">
                  {new Date(post.date).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
                <h2 className="text-2xl font-semibold group-hover:text-blue-600 transition-colors mb-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  {post.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
                <span className="inline-block mt-4 text-blue-600 font-medium group-hover:underline">
                  Ler mais &rarr;
                </span>
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
