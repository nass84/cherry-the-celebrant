import { useRoute, Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowLeft } from "lucide-react";
import { blogPosts } from "@/data/blog";
import dividerImage from "@/assets/divider-light.webp";
import hatDadImage from "@/assets/good-hat-good-dad.webp";
import matesImage from "@/assets/mates-make-the-wedding.webp";

export default function BlogPostPage() {
  const [, params] = useRoute("/blog/:slug");
  const post = blogPosts.find((p) => p.slug === params?.slug);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#f5f1e8] dark:bg-gray-900 flex items-center justify-center">
        <Card className="p-12 bg-white dark:bg-gray-800 border-2 border-black dark:border-white">
          <p className="font-['Nunito',sans-serif] text-gray-600 dark:text-gray-400 mb-4">
            Post not found.
          </p>
          <Link href="/blog">
            <Button variant="outline" className="border-2 border-black dark:border-white" data-testid="button-back-blog-error">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const renderContent = (content: string) => {
    const paragraphs = content.split("\n\n");
    return paragraphs.map((para, index) => {
      if (para.startsWith("**") && para.includes("**")) {
        const headerMatch = para.match(/^\*\*(.+?)\*\*/);
        if (headerMatch) {
          const header = headerMatch[1];
          const rest = para.replace(/^\*\*.+?\*\*\s*/, "");
          return (
            <div key={index} className="mb-6">
              <h3 className="font-['Instrument_Serif',serif] text-2xl text-[#AB0F25] mb-3">{header}</h3>
              {rest && <p className="font-['Nunito',sans-serif] text-lg leading-relaxed text-gray-700 dark:text-gray-300">{rest}</p>}
            </div>
          );
        }
      }
      if (para === "---") {
        return <img key={index} src={dividerImage} alt="" className="w-full max-w-md mx-auto my-8 opacity-60" />;
      }
      return (
        <p key={index} className="font-['Nunito',sans-serif] text-lg leading-relaxed text-gray-700 dark:text-gray-300 mb-6">
          {para}
        </p>
      );
    });
  };

  const isWeddingMustDos = post.slug === "my-five-wedding-must-dos";

  return (
    <div className="min-h-screen bg-[#f5f1e8] dark:bg-gray-900 text-black dark:text-white">
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog">
            <Button variant="ghost" className="mb-8 font-['Nunito',sans-serif]" data-testid="button-back-blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Button>
          </Link>

          <article>
            <header className="mb-12">
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <span className="inline-flex items-center gap-1 font-['Nunito',sans-serif]">
                  <Calendar className="h-4 w-4" />
                  {new Date(post.publishedAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  })}
                </span>
                <span className="text-[#AB0F25] font-['Nunito',sans-serif] font-bold">
                  {post.category}
                </span>
              </div>
              
              <h1 className="font-['MonteCarlo',cursive] text-4xl lg:text-5xl mb-6" data-testid="text-blog-title">
                {post.title}
              </h1>
            </header>

            {isWeddingMustDos && (
              <div className="mb-12">
                <img 
                  src={hatDadImage} 
                  alt="Cherry with her Dad at her wedding" 
                  className="w-full rounded-md border-2 border-black dark:border-white"
                  data-testid="img-blog-hero"
                />
                <p className="font-['Nunito',sans-serif] text-sm text-gray-500 dark:text-gray-400 mt-2 italic text-center">
                  Good hat, good Dad
                </p>
              </div>
            )}

            <div className="prose prose-lg max-w-none">
              {renderContent(post.content)}
            </div>

            {isWeddingMustDos && (
              <div className="mt-12">
                <img 
                  src={matesImage} 
                  alt="Cherry with friends at her wedding" 
                  className="w-full rounded-md border-2 border-black dark:border-white"
                  data-testid="img-blog-friends"
                />
                <p className="font-['Nunito',sans-serif] text-sm text-gray-500 dark:text-gray-400 mt-2 italic text-center">
                  Friends are our family
                </p>
              </div>
            )}
          </article>

          <div className="mt-16 text-center">
            <img src={dividerImage} alt="" className="w-full max-w-md mx-auto mb-8 opacity-60" />
            <Link href="/blog">
              <Button variant="outline" className="border-2 border-black dark:border-white font-['Nunito',sans-serif]" data-testid="button-back-blog-bottom">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
