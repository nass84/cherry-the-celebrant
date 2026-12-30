import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { Link } from "wouter";
import { blogPosts } from "@/data/blog";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#f5f1e8] dark:bg-gray-900 text-black dark:text-white">
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-['MonteCarlo',cursive] text-5xl lg:text-6xl mb-6">
              Stories & Reflections
            </h1>
            <p className="text-lg font-['Nunito',sans-serif] max-w-2xl mx-auto text-gray-700 dark:text-gray-300">
              Thoughts on ceremonies, life transitions, and the moments that matter.
            </p>
          </div>

          {blogPosts.length > 0 ? (
            <div className="space-y-8">
              {blogPosts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card 
                    className="p-8 bg-white dark:bg-gray-800 border-2 border-black dark:border-white hover:border-[#AB0F25] transition-all cursor-pointer"
                    data-testid={`card-blog-post-${post.slug}`}
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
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
                      
                      <h2 className="font-['Instrument_Serif',serif] text-3xl">
                        {post.title}
                      </h2>
                      
                      <p className="font-['Nunito',sans-serif] text-gray-700 dark:text-gray-300 leading-relaxed">
                        {post.excerpt}
                      </p>
                      
                      <div>
                        <Button 
                          variant="outline" 
                          className="border-2 border-black dark:border-white font-['Nunito',sans-serif]"
                          data-testid={`button-read-${post.slug}`}
                        >
                          Read More
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <Card className="p-12 bg-white dark:bg-gray-800 border-2 border-black dark:border-white">
                <p className="font-['Nunito',sans-serif] text-gray-600 dark:text-gray-400">
                  No blog posts yet. Check back soon for stories and reflections.
                </p>
              </Card>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
