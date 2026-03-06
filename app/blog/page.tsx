import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <main className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold mb-8">Meu Blog de Desenvolvimento</h1>
      <p className="text-gray-600 mb-8">
        Compartilhando experiências, desafios e aprendizados na jornada tech.
      </p>

      {/* Seção de Tags */}
      <div className="mb-12">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Filtrar por tag:</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog/tag/${tag}`}
              className="px-3 py-1 bg-gray-100 hover:bg-blue-100 hover:text-blue-600 text-gray-600 text-sm rounded-full transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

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
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-50 text-gray-500 text-xs rounded-md"
                  >
                    #{tag}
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
    </main>
  );
}
