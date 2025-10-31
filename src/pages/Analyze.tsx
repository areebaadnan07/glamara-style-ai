import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Upload, Camera, Sparkles, ArrowLeft, Sun, Moon, PartyPopper } from "lucide-react";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Analyze = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<string>("");
  const [timeOfDay, setTimeOfDay] = useState<string>("");
  const { toast } = useToast();

  const events = [
    { id: "wedding", label: "Wedding", icon: "💍" },
    { id: "party", label: "Party", icon: "🎉" },
    { id: "casual", label: "Casual", icon: "👗" },
    { id: "office", label: "Office", icon: "💼" },
  ];

  const times = [
    { id: "day", label: "Day", icon: Sun },
    { id: "evening", label: "Evening", icon: Moon },
    { id: "night", label: "Night", icon: Moon },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedImage) {
      toast({
        title: "No image selected",
        description: "Please upload a photo first",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // TODO: Connect to TensorFlow.js model for skin analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      toast({
        title: "Analysis Complete!",
        description: "Your personalized recommendations are ready",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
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
            AI Skin Analysis
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Upload your photo for personalized beauty recommendations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Upload Section */}
          <Card className="gradient-card p-6 shadow-soft">
            <h3 className="text-xl font-serif font-semibold mb-4 text-card-foreground">
              Upload Your Photo
            </h3>
            
            <div className="space-y-4">
              {selectedImage ? (
                <div className="relative rounded-lg overflow-hidden aspect-square">
                  <img
                    src={selectedImage}
                    alt="Uploaded"
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm rounded-full p-2 hover:bg-background transition-smooth"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="block">
                  <div className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:border-primary transition-smooth aspect-square flex flex-col items-center justify-center">
                    <Upload className="w-12 h-12 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-sm text-muted-foreground">
                      PNG, JPG up to 10MB
                    </p>
                  </div>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={handleImageUpload}
                  />
                </label>
              )}

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 border-primary hover:bg-primary/10"
                  onClick={() => {
                    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
                    input?.click();
                  }}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-primary hover:bg-primary/10"
                >
                  <Camera className="mr-2 h-4 w-4" />
                  Camera
                </Button>
              </div>
            </div>
          </Card>

          {/* Event Selection */}
          <Card className="gradient-card p-6 shadow-soft">
            <h3 className="text-xl font-serif font-semibold mb-4 text-card-foreground">
              Event & Time
            </h3>

            <div className="space-y-6">
              <div>
                <Label className="text-sm font-medium mb-3 block text-card-foreground">
                  Select Event Type
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {events.map((event) => (
                    <button
                      key={event.id}
                      onClick={() => setSelectedEvent(event.id)}
                      className={`p-4 rounded-lg border-2 transition-smooth text-left ${
                        selectedEvent === event.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{event.icon}</span>
                      <span className="text-sm font-medium text-card-foreground">
                        {event.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block text-card-foreground">
                  Time of Day
                </Label>
                <div className="grid grid-cols-3 gap-3">
                  {times.map((time) => {
                    const Icon = time.icon;
                    return (
                      <button
                        key={time.id}
                        onClick={() => setTimeOfDay(time.id)}
                        className={`p-3 rounded-lg border-2 transition-smooth flex flex-col items-center gap-2 ${
                          timeOfDay === time.id
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="text-xs font-medium text-card-foreground">
                          {time.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !selectedImage}
                className="w-full gradient-button shadow-soft hover:shadow-elevated transition-smooth py-6"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin mr-2 h-5 w-5 border-2 border-primary-foreground border-t-transparent rounded-full" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Analyze Skin
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>

        {/* Info Card */}
        <Card className="gradient-card p-6 shadow-soft mt-6 border-2 border-accent/20">
          <h4 className="font-serif font-semibold mb-2 text-card-foreground flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            How it works
          </h4>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Our AI analyzes your skin tone and type using advanced computer vision. 
            Based on your event and time preferences, we'll recommend the perfect makeup 
            and skincare products from top Pakistani brands.
          </p>
          <p className="text-xs text-muted-foreground mt-3 italic">
            Note: This requires a trained TensorFlow.js model for production use
          </p>
        </Card>
      </div>
    </div>
  );
};

const Label = ({ className, children, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) => (
  <label className={className} {...props}>
    {children}
  </label>
);

export default Analyze;
