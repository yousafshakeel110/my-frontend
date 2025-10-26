import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Architect AI. How can I help you today?", sender: "bot" }
  ]);
  const [inputMessage, setInputMessage] = useState("");

  const botResponses = {
    "floor plan": "Our AI Floor Plan Generator can create optimized layouts in seconds! Visit our AI Tools page to try it out.",
    "price": "Our products range from $39.99 to $149.99. Check out our Store for the full catalog!",
    "tools": "We offer 5 AI-powered tools: Floor Plan Generator, 3D Concept Creator, Facade Style Designer, AI Moodboard Builder, and Interior Style Advisor.",
    "hello": "Hello! I'm here to help you explore ArchiMind AI. What would you like to know?",
    "hi": "Hi there! Ask me about our AI tools, products, or anything else!",
    "help": "I can help you with: AI Tools info, Product pricing, Demo requests, General questions. What would you like to know?",
    "demo": "You can try our AI tool demos on the AI Tools page. Each tool has an interactive demo!",
    "buy": "Visit our Store page to browse and purchase templates, presets, and e-books!",
    "default": "That's a great question! For detailed information, please visit our AI Tools or Store pages, or contact our support team."
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = { text: inputMessage, sender: "user" };
    setMessages([...messages, userMessage]);

    // Simple keyword matching for bot response
    const lowerInput = inputMessage.toLowerCase();
    let botResponse = botResponses.default;

    for (const [key, value] of Object.entries(botResponses)) {
      if (lowerInput.includes(key)) {
        botResponse = value;
        break;
      }
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { text: botResponse, sender: "bot" }]);
    }, 500);

    setInputMessage("");
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
          data-testid="chatbot-open-btn"
        >
          <MessageCircle className="w-8 h-8" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed bottom-8 right-8 w-96 h-[500px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200"
          data-testid="chatbot-window"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold">Ask Architect AI</h3>
                <p className="text-xs opacity-90">Always here to help</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} data-testid="chatbot-close-btn">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow overflow-y-auto p-4 space-y-3" data-testid="chatbot-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                data-testid={`chatbot-message-${index}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                    msg.sender === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                data-testid="chatbot-input"
              />
              <Button
                onClick={handleSendMessage}
                className="bg-blue-600 hover:bg-blue-700"
                data-testid="chatbot-send-btn"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;