// import React from "react";
// import Header from "../components/header";
// import Footer from "../components/footer";
// import blogPost from "../data";
// import { Link } from "react-router-dom";

// export default function BlogPostPage() {
//   return (
//     <div className="font-sans antialiased text-gray-900">
//       <Header />

//       <main className="max-w-5xl mx-auto px-4 py-10">
//         <h1 className="text-4xl font-bold mb-6 text-center">Borneo Blog</h1>
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {blogPost.map((post) => (
//             <div key={post.id} className="border rounded-lg overflow-hidden shadow hover:shadow-md transition">
//               <img
//                 src={post.image}
//                 alt={post.title}
//                 className="w-full h-48 object-cover"
//               />
//               <div className="p-5">
//                 <p className="text-sm text-gray-500">{post.date} · {post.category}</p>
//                 <h2 className="text-xl font-semibold my-2">{post.title}</h2>
//                 <p className="text-gray-700 mb-4">{post.excerpt}</p>
//                 <Link
//                   to={`/blog/${post.id}`}
//                   className="text-indigo-600 hover:text-indigo-800 font-medium"
//                 >
//                   Read more →
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// }