import React, { useState } from "react";
import { Brain, Layers, Palette, Zap, Sparkles, X } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const AITools = () => {
  const [selectedTool, setSelectedTool] = useState(null);
  const [demoInput, setDemoInput] = useState("");

  const tools = [
    {
      id: 1,
      icon: <Brain className="w-16 h-16" />,
      title: "AI Floor Plan Generator",
      description: "Generate optimized floor plans instantly based on your requirements. Input room count, square footage, and style preferences.",
      features: ["Code compliance checking", "Multiple layout options", "Furniture placement", "Natural light optimization"],
      demoPlaceholder: "E.g., 3 bedroom house, 2000 sq ft, modern style"
    },
    {
      id: 2,
      icon: <Layers className="w-16 h-16" />,
      title: "3D Concept Creator",
      description: "Transform 2D sketches and ideas into stunning 3D architectural concepts using advanced AI visualization.",
      features: ["Sketch to 3D conversion", "Multiple angle renders", "Material suggestions", "Lighting simulation"],
      demoPlaceholder: "Describe your building concept..."
    },
    {
      id: 3,
      icon: <Palette className="w-16 h-16" />,
      title: "Facade Style Designer",
      description: "Experiment with unlimited facade designs using AI style transfer. Apply different architectural styles instantly.",
      features: ["Style transfer technology", "Historical style references", "Modern interpretations", "Material variations"],
      demoPlaceholder: "E.g., Modern glass facade with Art Deco elements"
    },
    {
      id: 4,
      icon: <Zap className="w-16 h-16" />,
      title: "AI Moodboard Builder",
      description: "Create compelling design moodboards with AI-curated imagery matching your design vision perfectly.",
      features: ["Smart image curation", "Color palette extraction", "Style consistency", "Export ready boards"],
      demoPlaceholder: "Describe your design mood or theme..."
    },
    {
      id: 5,
      icon: <Sparkles className="w-16 h-16" />,
      title: "Interior Style Advisor",
      description: "Get AI-powered recommendations for interior styles, color schemes, and furniture placement.",
      features: ["Style matching", "Color harmony analysis", "Furniture suggestions", "Trend insights"],
      demoPlaceholder: "E.g., Minimalist living room with warm tones"
    }
  ];

  const handleDemoSubmit = () => {
    if (!demoInput.trim()) {
      toast.error("Please enter your requirements");
      return;
    }
    toast.success("AI processing your request... This is a demo version!");
    setTimeout(() => {
      toast.info("In production, you'll see generated results here.");
    }, 1500);
  };

  return (
    <div className="ai-tools-page pt-24">
      {/* Header */}
      <section className="section-padding bg-gradient-to-br from-blue-50 to-cyan-50" data-testid="ai-tools-header">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="ai-tools-heading">
            AI-Powered <span className="text-gradient">Design Tools</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Accelerate your design workflow with cutting-edge artificial intelligence tools built specifically for architects and designers
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="section-padding bg-white" data-testid="tools-grid-section">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map((tool) => (
              <div
                key={tool.id}
                className="feature-card bg-white p-8 rounded-2xl border border-gray-200 flex flex-col"
                data-testid={`tool-card-${tool.id}`}
              >
                <div className="text-blue-600 mb-4">{tool.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{tool.title}</h3>
                <p className="text-gray-600 mb-4 flex-grow">{tool.description}</p>
                <ul className="mb-6 space-y-2">
                  {tool.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-500 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => setSelectedTool(tool)}
                  className="w-full btn-primary"
                  data-testid={`try-tool-btn-${tool.id}`}
                >
                  Try Demo
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      <Dialog open={!!selectedTool} onOpenChange={() => setSelectedTool(null)}>
        <DialogContent className="max-w-2xl" data-testid="tool-demo-modal">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold flex items-center gap-3">
              {selectedTool?.icon}
              {selectedTool?.title}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <p className="text-gray-600">{selectedTool?.description}</p>
            <div className="bg-gray-50 p-6 rounded-xl">
              <label className="block text-sm font-semibold mb-2">Enter Your Requirements:</label>
              <Input
                placeholder={selectedTool?.demoPlaceholder}
                value={demoInput}
                onChange={(e) => setDemoInput(e.target.value)}
                className="mb-4"
                data-testid="demo-input"
              />
              <Button onClick={handleDemoSubmit} className="w-full btn-primary" data-testid="demo-submit-btn">
                Generate with AI
              </Button>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Demo Note:</strong> This is a demonstration interface. In the full version, you'll see AI-generated results, download options, and advanced customization features.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AITools;