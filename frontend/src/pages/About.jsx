import React from "react";
import { Target, Eye, Users } from "lucide-react";

const About = () => {
  return (
    <div className="about-page pt-24">
      {/* Header */}
      <section className="section-padding bg-gradient-to-br from-amber-50 to-orange-50" data-testid="about-header">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="about-heading">
            About <span className="text-gradient">ArchiMind AI</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Pioneering the future of architecture through artificial intelligence
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white" data-testid="mission-vision-section">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="glass-effect p-10 rounded-3xl" data-testid="vision-card">
              <div className="text-blue-600 mb-4">
                <Eye className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                Empowering the next generation of architects through AI. We envision a world where artificial intelligence amplifies human creativity, making world-class design accessible to everyone.
              </p>
            </div>

            <div className="glass-effect p-10 rounded-3xl" data-testid="mission-card">
              <div className="text-blue-600 mb-4">
                <Target className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                Simplify and accelerate the design process using intelligent automation. We're building tools that handle repetitive tasks so architects can focus on creativity, innovation, and strategic thinking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-gradient-to-br from-blue-50 to-cyan-50" data-testid="story-section">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-4xl font-bold text-center mb-12">Our Story</h2>
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              ArchiMind AI was founded by a team of architects and AI engineers who experienced firsthand the time-consuming nature of architectural design. We spent countless hours on tasks that could be automated, taking time away from the creative work we loved.
            </p>
            <p>
              In 2023, we decided to change that. We combined cutting-edge artificial intelligence with deep architectural expertise to create tools that genuinely help designers work faster and better.
            </p>
            <p>
              Today, ArchiMind AI serves thousands of architects, designers, and students worldwide. Our platform has helped generate over 100,000 floor plans, create countless 3D visualizations, and accelerate projects that would have taken weeks into days.
            </p>
            <p>
              We're just getting started. As AI technology evolves, so will our tools, always with one goal: empowering architects to build the future.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white" data-testid="values-section">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center" data-testid="value-innovation">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation First</h3>
              <p className="text-gray-600">We push boundaries and embrace new technologies to stay ahead of the curve.</p>
            </div>

            <div className="text-center" data-testid="value-quality">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Quality Obsessed</h3>
              <p className="text-gray-600">Every tool we build is tested rigorously to ensure professional-grade results.</p>
            </div>

            <div className="text-center" data-testid="value-community">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">Community Driven</h3>
              <p className="text-gray-600">We listen to our users and build features that solve real-world problems.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;