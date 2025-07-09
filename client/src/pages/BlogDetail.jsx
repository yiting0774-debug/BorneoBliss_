import React from "react";
import { useParams, Link } from "react-router-dom";
import data from "../data";
import { FaArrowLeft } from "react-icons/fa";

// Reusable Badge component
const Badge = ({ children, className = "" }) => (
  <span
    className={`inline-block px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 ${className}`}
  >
    {children}
  </span>
);

const BlogDetail = () => {
  const params = useParams();
  const id = Number(params.id);

  const post = data.en.blogPost.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="p-6 text-center text-gray-500">
        Blog post not found.{" "}
        <Link to="/Blogs" className="text-blue-600 underline">
          Go back to blog list
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-10">
        <Link
          to="/Blogs"
          className="inline-flex items-center text-sm text-blue-600 hover:underline mb-6"
        >
          <FaArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-3 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center flex-wrap gap-3 text-sm text-gray-600 mb-4">
          <Badge>{post.category}</Badge>
          <span>{new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
          })}</span>
          <span>By <span className="font-semibold text-gray-700">{post.author}</span></span>
        </div>

        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="w-full rounded-2xl object-cover mb-8 transition-transform duration-300 hover:scale-[1.01] shadow-md"
          />
        )}

        <div className="text-gray-800 leading-relaxed space-y-4 text-base">
          {post.content
            .split("\n\n")
            .map((paragraph, idx) => (
              <p key={idx}>{paragraph.trim()}</p>
            ))}
        </div>

        {post.tags && post.tags.length > 0 && (
          <div className="mt-10">
            <h4 className="text-sm font-medium text-gray-500 mb-2">Tags:</h4>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Badge key={index} className="bg-blue-200 text-blue-900">
                  #{tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogDetail;
