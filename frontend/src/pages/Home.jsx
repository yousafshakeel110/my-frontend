import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Brain, Layers, Palette } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [leadForm, setLeadForm] = useState({ name: "", email: "" });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const features = [
    {
      icon: <Brain className="w-12 h-12" />,
      title: "AI Floor Plan Generator",
      description: "Generate optimized floor plans in seconds using advanced AI algorithms",
      link: "/ai-tools"
    },
    {
      icon: <Layers className="w-12 h-12" />,
      title: "3D Concept Creator",
      description: "Transform sketches into stunning 3D architectural concepts instantly",
      link: "/ai-tools"
    },
    {
      icon: <Palette className="w-12 h-12" />,
      title: "Facade Style Designer",
      description: "Experiment with infinite facade designs using AI style transfer",
      link: "/ai-tools"
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "AI Moodboard Builder",
      description: "Create compelling design moodboards with AI-curated imagery",
      link: "/ai-tools"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Lead Architect at Urban Designs",
      text: "ArchiMind AI has transformed our design workflow. We're delivering concepts 3x faster while maintaining creative excellence."
    },
    {
      name: "James Chen",
      role: "Interior Designer",
      text: "The AI tools are incredible! I can explore dozens of design variations in minutes. It's like having a creative assistant 24/7."
    },
    {
      name: "Maria Rodriguez",
      role: "Architecture Student",
      text: "As a student, ArchiMind AI helps me learn and experiment with designs I never thought possible. The templates are a game-changer!"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handleLeadSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/leads`, leadForm);
      toast.success("Thanks! Check your email for the free resources.");
      setLeadForm({ name: "", email: "" });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)" }}>
        <div className="hero-grid-animation"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-heading">
            Design Smarter, Build Faster —<br />
            <span className="text-gradient">The Future of Architecture is AI</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-3xl mx-auto" data-testid="hero-subtext">
            Empowering architects and designers through artificial intelligence
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/ai-tools" data-testid="try-ai-tools-btn">
              <button className="btn-primary">
                Try AI Tools <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            <Link to="/store" data-testid="shop-templates-btn">
              <button className="btn-secondary">
                Shop Templates
              </button>
            </Link>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" data-testid="join-community-btn">
              <button className="btn-secondary">
                Join the Community
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white" data-testid="features-section">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16" data-testid="features-heading">
            AI-Powered Design Tools
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Link to={feature.link} key={index} data-testid={`feature-card-${index}`}>
                <div className="feature-card bg-white p-8 rounded-2xl border border-gray-200 h-full">
                  <div className="text-blue-600 mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Form Section */}
      <section className="section-padding" style={{ background: "linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%)" }} data-testid="lead-form-section">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6" data-testid="lead-form-heading">
            Download Free Architecture Resources
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Get instant access to 20+ premium templates, CAD blocks, and AI prompts
          </p>
          <form onSubmit={handleLeadSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" data-testid="lead-form">
            <input
              type="text"
              placeholder="Your Name"
              value={leadForm.name}
              onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
              className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:border-blue-500"
              required
              data-testid="lead-form-name-input"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={leadForm.email}
              onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
              className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:border-blue-500"
              required
              data-testid="lead-form-email-input"
            />
            <button type="submit" className="btn-primary" data-testid="lead-form-submit-btn">
              Get Resources
            </button>
          </form>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white" data-testid="testimonials-section">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16" data-testid="testimonials-heading">
            Trusted by Designers Worldwide
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="glass-effect p-10 rounded-3xl text-center transition-all duration-500" data-testid="testimonial-card">
              <p className="text-xl text-gray-700 mb-6 italic">"{testimonials[currentTestimonial].text}"</p>
              <h4 className="font-bold text-lg">{testimonials[currentTestimonial].name}</h4>
              <p className="text-gray-500">{testimonials[currentTestimonial].role}</p>
            </div>
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial ? "bg-blue-600 w-8" : "bg-gray-300"
                  }`}
                  data-testid={`testimonial-indicator-${index}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;