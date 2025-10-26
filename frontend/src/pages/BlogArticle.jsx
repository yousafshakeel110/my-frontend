import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Calendar, User, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BlogArticle = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${API}/blog/${id}`);
      setPost(response.data);
    } catch (error) {
      toast.error("Failed to load article");
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="blog-article-page pt-24" data-testid="blog-article">
      <article className="section-padding bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link to="/blog" className="inline-flex items-center text-blue-600 font-semibold mb-8 hover:underline" data-testid="back-to-blog-link">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>

          <div className="mb-8">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-96 object-cover rounded-2xl"
            />
          </div>

          <div className="flex items-center gap-4 text-gray-500 mb-6">
            <span className="flex items-center gap-2">
              <User className="w-5 h-5" />
              {post.author}
            </span>
            <span className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              {post.date}
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="article-title">{post.title}</h1>

          <div className="prose prose-lg max-w-none" data-testid="article-content">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                return <h3 key={index} className="text-2xl font-bold mt-8 mb-4">{paragraph.slice(2, -2)}</h3>;
              }
              return paragraph.trim() && <p key={index} className="mb-4 text-gray-700 leading-relaxed">{paragraph}</p>;
            })}
          </div>

          <div className="mt-12 p-8 bg-blue-50 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4">Ready to try AI-powered design?</h3>
            <p className="text-gray-700 mb-6">Explore our AI tools and transform your architectural workflow today.</p>
            <Link to="/ai-tools">
              <button className="btn-primary" data-testid="explore-tools-btn">
                Explore AI Tools
              </button>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogArticle;