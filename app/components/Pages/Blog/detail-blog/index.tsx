"use client";
import Header from "@/app/components/Fragements/Header";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { FaArrowLeft, FaCalendarAlt, FaTag, FaUser } from "react-icons/fa";

import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlForImage } from "@/sanity/lib/image";
import type { SanityPost } from "@/sanity/lib/queries";
import Image from "next/image";
import { CodeBlock } from "@/app/components/Elements/CodeBlock";
import { ShareButtons } from "@/app/components/Elements/ShareButtons";
import { ReadingProgress } from "@/app/components/Elements/ReadingProgress";
import {
  TableOfContents,
  getHeadings,
} from "@/app/components/Elements/TableOfContents";
import { RelatedArticles } from "@/app/components/Elements/RelatedArticles";
import { LearnPathStrip } from "@/app/components/Elements/LearnPathStrip";
import { CurriculumNav } from "@/app/components/Elements/CurriculumNav";
import type { SanityPostPath } from "@/sanity/lib/queries";
import { getRelatedPosts } from "@/app/utils/related-posts";

interface BlogDetailProps {
  post: SanityPost;
  posts: SanityPost[];
  learnPath?: SanityPostPath | null;
}

const ptComponents: PortableTextComponents = {
  block: {
    h2: ({ value, children }: { value: { _key?: string }; children?: ReactNode }) => (
      <h2 id={value._key} className="scroll-mt-28">
        {children}
      </h2>
    ),
    h3: ({ value, children }: { value: { _key?: string }; children?: ReactNode }) => (
      <h3 id={value._key} className="scroll-mt-28">
        {children}
      </h3>
    ),
    h4: ({ value, children }: { value: { _key?: string }; children?: ReactNode }) => (
      <h4 id={value._key} className="scroll-mt-28">
        {children}
      </h4>
    ),
  },
  types: {
    code: ({ value }: { value: { code: string; language?: string } }) => (
      <CodeBlock code={value.code} language={value.language} />
    ),
    image: ({ value }: { value: { alt?: string } }) => (
      <figure className="block my-8">
        <Image
          src={urlForImage(value as never)}
          alt={value.alt || ""}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 100vw, 1024px"
          className="rounded-lg w-full h-auto"
        />
      </figure>
    ),
  },
};


export const BlogDetailView = ({ post, posts, learnPath }: BlogDetailProps) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Post comes from Sanity (fetched in the page)
  const blogPost = post;

  const headings = blogPost ? getHeadings(blogPost.body) : [];
  const relatedPosts =
    blogPost && posts ? getRelatedPosts(posts, blogPost.slug) : [];

  // Prevent hydration mismatch by not rendering until mounted
  if (!isMounted) {
    return (
      <div className="w-full min-h-screen pt-28 px-6 md:px-0">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  // If blog post not found, show 404
  if (!blogPost) {
    return (
      <div className="w-full min-h-screen pt-28 px-6 md:px-0">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Blog Post Not Found
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            The blog post you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/blogs"
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors duration-200"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen pt-28 px-6 md:px-0">
      <ReadingProgress />
      <div className="mb-6">
        <Link
          href="/blogs"
          className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          <FaArrowLeft />
          Back to Blogs
        </Link>
      </div>

      <Header title={blogPost.title} description={blogPost.excerpt} />

      <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <FaUser />
          <span>{blogPost.author}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendarAlt />
          <span>
            {new Date(blogPost.publishedAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span>{blogPost.readTime}</span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {blogPost.tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
          >
            <FaTag className="text-xs" />
            {tag}
          </span>
        ))}
      </div>

      {learnPath && (
        <LearnPathStrip path={learnPath} postSlug={blogPost.slug} />
      )}

      <hr className="border-1.5 border-black dark:border-white mt-7" />

      {blogPost.coverUrl && (
        <div className="mt-8 relative w-full aspect-[16/9] overflow-hidden rounded-xl">
          <Image
            src={blogPost.coverUrl}
            alt={blogPost.coverAlt || blogPost.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {headings.length > 0 && (
        <details className="group lg:hidden mt-10 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
          <summary className="px-4 py-3 text-sm font-semibold text-gray-900 dark:text-gray-100 cursor-pointer list-none flex items-center justify-between">
            Daftar Isi
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4 text-gray-400 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </summary>
          <div className="px-4 pb-4">
            <TableOfContents headings={headings} />
          </div>
        </details>
      )}

      <div className="mt-6 lg:mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-10 items-start">
        <article className="max-w-4xl min-w-0">
          <div
            className="prose prose-lg dark:prose-invert max-w-none
                     prose-headings:text-gray-900 dark:prose-headings:text-gray-100
                     prose-p:text-gray-700 dark:prose-p:text-gray-300
                     prose-strong:text-gray-900 dark:prose-strong:text-gray-100
                     prose-ul:text-gray-700 dark:prose-ul:text-gray-300
                     prose-li:text-gray-700 dark:prose-li:text-gray-300
                     prose-code:text-gray-900 dark:prose-code:text-gray-100
                     prose-code:bg-gray-100 dark:prose-code:bg-gray-800
                     prose-code:px-1 prose-code:py-0.5 prose-code:rounded
                     prose-pre:bg-gray-100 dark:prose-pre:bg-gray-800
                     prose-pre:text-gray-900 dark:prose-pre:text-gray-100"
          >
            {blogPost.body ? (
              <PortableText value={blogPost.body as never} components={ptComponents} />
            ) : null}
          </div>
        </article>
        {headings.length > 0 && (
          <aside className="hidden lg:block sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Daftar Isi
            </p>
            <TableOfContents headings={headings} />
          </aside>
        )}
      </div>

      <div
        id="article-end"
        className="mt-16 mb-16 pt-8 border-t border-gray-200 dark:border-gray-700"
      >
        <div className="flex justify-center mb-8">
          <ShareButtons title={blogPost.title} />
        </div>
        <RelatedArticles posts={relatedPosts} />
{learnPath ? (
          <CurriculumNav path={learnPath} postSlug={blogPost.slug} />
        ) : (
                <div className="flex justify-between items-center mt-16">
          {(() => {
            const currentIndex = posts.findIndex(
              (blog) => blog.slug === blogPost.slug
            );
            const previousBlog =
              currentIndex > 0 ? posts[currentIndex - 1] : null;
            const nextBlog =
              currentIndex < posts.length - 1
                ? posts[currentIndex + 1]
                : null;

            return (
              <>
                {previousBlog ? (
                  <Link
                    href={`/blogs/${previousBlog.slug}`}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    <FaArrowLeft />
                    Previous Article
                  </Link>
                ) : (
                  <div></div>
                )}
                {nextBlog ? (
                  <Link
                    href={`/blogs/${nextBlog.slug}`}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    Next Article
                    <FaArrowLeft className="rotate-180" />
                  </Link>
                ) : (
                  <div></div>
                )}
              </>
            );
          })()}
        </div>
        )}
      </div>
    </div>
  );
};
