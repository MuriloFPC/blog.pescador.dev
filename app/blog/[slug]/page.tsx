import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto py-12 px-6">
      <Link
        href="/blog"
        className="inline-flex items-center text-sm text-gray-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors mb-8"
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Voltar para o blog
      </Link>

      <header className="mb-12">
        <span className="text-sm text-gray-500 dark:text-zinc-500 mb-2 block">
          {new Date(post.metadata.date).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-black dark:text-white">
          {post.metadata.title}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
          {post.metadata.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {post.metadata.tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog/tag/${tag}`}
              className="px-3 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-blue-400 text-sm font-medium rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </header>

      <div className="prose prose-blue dark:prose-invert lg:prose-xl max-w-none">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
