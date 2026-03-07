import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/posts";

export default function BlogPage() {
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <main className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold mb-8 text-black dark:text-white">Darvit | Blog de Desenvolvimento</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Compartilhando experiências, desafios e aprendizados na jornada tech.
      </p>

      {/* Seção de Tags */}
      <div className="mb-12">
        <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4">Filtrar por tag:</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog/tag/${tag}`}
              className="px-3 py-1 bg-gray-100 dark:bg-zinc-800 hover:bg-blue-100 dark:hover:bg-blue-900 hover:text-blue-600 dark:hover:text-blue-300 text-gray-600 dark:text-gray-300 text-sm rounded-full transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-8">
        {posts.map((post) => (
          <article key={post.slug} className="border-b pb-8 border-gray-100 dark:border-zinc-800 last:border-0">
            <Link href={`/blog/${post.slug}`} className="group">
              <span className="text-sm text-gray-500 dark:text-zinc-500 mb-2 block">
                {new Date(post.date).toLocaleDateString("pt-BR", {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <h2 className="text-2xl font-semibold text-black dark:text-white group-hover:text-blue-600 transition-colors mb-2">
                {post.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                {post.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-gray-50 dark:bg-zinc-900 text-gray-500 dark:text-zinc-400 text-xs rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <span className="inline-block mt-4 text-blue-600 dark:text-blue-400 font-medium group-hover:underline">
                Ler mais &rarr;
              </span>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
