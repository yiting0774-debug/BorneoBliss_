import React from "react";
import { Link } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";
import Header from "../components/header";
import Footer from "../components/footer";
import data from "../data";

const Blogs = () => {

  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-quaternary)]">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-12">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          Latest Blog Posts
        </h1>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {data.en.blogPost.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-md hover:shadow-xl rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1"
            >
              {post.image ? (
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              ) : (
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                  No Image Available
                </div>
              )}

              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-blue-600 font-medium uppercase mb-2">
                  <FaBookOpen size={16} />
                  <span>{post.category}</span>
                </div>

                <h2 className="text-xl font-semibold text-gray-800 leading-snug line-clamp-2 mb-3">
                  {post.title}
                </h2>

                <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                  {post.excerpt}
                </p>

                <div className="text-xs text-gray-500 mb-3">
                  By <span className="font-semibold">{post.author}</span> on{" "}
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <Link
                  to={`/blog/${post.id}`}
                  className="inline-block text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition"
                >
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blogs;
