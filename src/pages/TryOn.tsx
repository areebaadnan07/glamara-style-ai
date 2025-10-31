import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Camera, RotateCcw } from "lucide-react";
import { Link } from "react-router-dom";

const TryOn = () => {
  const [selectedCategory, setSelectedCategory] = useState("lipstick");
  const [selectedShade, setSelectedShade] = useState<string | null>(null);

  const categories = [
    { id: "lipstick", label: "Lipstick", icon: "💄" },
    { id: "blush", label: "Blush", icon: "🌸" },
    { id: "eyeshadow", label: "Eyeshadow", icon: "✨" },
    { id: "foundation", label: "Foundation", icon: "🎨" },
  ];

  const shades = {
    lipstick: [
      { id: "l1", name: "Rose Mauve", color: "#C97C95" },
      { id: "l2", name: "Berry Wine", color: "#8B4367" },
      { id: "l3", name: "Nude Pink", color: "#E8C4D4" },
      { id: "l4", name: "Coral Bliss", color: "#FF7F7F" },
    ],
    blush: [
      { id: "b1", name: "Peachy Glow", color: "#FFCBA4" },
      { id: "b2", name: "Rose Pink", color: "#FFB3C1" },
      { id: "b3", name: "Mauve", color: "#E0BBE4" },
    ],
    eyeshadow: [
      { id: "e1", name: "Golden Bronze", color: "#CD7F32" },
      { id: "e2", name: "Rose Gold", color: "#B76E79" },
      { id: "e3", name: "Plum", color: "#8E4585" },
    ],
    foundation: [
      { id: "f1", name: "Fair", color: "#F5D7C8" },
      { id: "f2", name: "Medium", color: "#D4A894" },
      { id: "f3", name: "Tan", color: "#B88A6C" },
    ],
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            AR Virtual Try-On
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            See how different makeup looks on you in real-time
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Camera View */}
          <div className="md:col-span-2">
            <Card className="gradient-card p-4 shadow-soft">
              <div className="aspect-video bg-muted/50 rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="text-center">
                  <Camera className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Camera preview will appear here
                  </p>
                  <Button className="gradient-button">
                    <Camera className="mr-2 h-4 w-4" />
                    Start Camera
                  </Button>
                </div>
                
                {/* AR Overlay Indicator */}
                {selectedShade && (
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-4 py-2">
                    <p className="text-sm font-medium">
                      Applying: {shades[selectedCategory as keyof typeof shades].find(s => s.id === selectedShade)?.name}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-4">
                <Button
                  variant="outline"
                  className="flex-1 border-primary hover:bg-primary/10"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
                <Button className="flex-1 gradient-button">
                  Save Look
                </Button>
              </div>
            </Card>

            <Card className="gradient-card p-4 shadow-soft mt-4 border-2 border-accent/20">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Note:</strong> AR try-on requires ARCore integration 
                and MediaPipe for facial landmark detection. This is a UI mockup showing the interface design.
              </p>
            </Card>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <Card className="gradient-card p-4 shadow-soft">
              <h3 className="font-serif font-semibold mb-4 text-card-foreground">
                Select Category
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setSelectedShade(null);
                    }}
                    className={`p-3 rounded-lg border-2 transition-smooth ${
                      selectedCategory === cat.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="text-2xl block mb-1">{cat.icon}</span>
                    <span className="text-xs font-medium text-card-foreground">
                      {cat.label}
                    </span>
                  </button>
                ))}
              </div>
            </Card>

            <Card className="gradient-card p-4 shadow-soft">
              <h3 className="font-serif font-semibold mb-4 text-card-foreground">
                Choose Shade
              </h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {shades[selectedCategory as keyof typeof shades].map((shade) => (
                  <button
                    key={shade.id}
                    onClick={() => setSelectedShade(shade.id)}
                    className={`w-full p-3 rounded-lg border-2 transition-smooth flex items-center gap-3 ${
                      selectedShade === shade.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-full border-2 border-border flex-shrink-0"
                      style={{ backgroundColor: shade.color }}
                    />
                    <span className="text-sm font-medium text-card-foreground text-left">
                      {shade.name}
                    </span>
                  </button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryOn;
