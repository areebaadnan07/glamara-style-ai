import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Scan, 
  Sparkles, 
  Heart, 
  History, 
  Menu, 
  User,
  LogOut,
  MessageSquare,
  Info
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [dailyTip, setDailyTip] = useState<string>("");
  const [loadingTip, setLoadingTip] = useState(false);

  useEffect(() => {
    if (user) {
      fetchDailyTip();
    }
  }, [user]);

  const fetchDailyTip = async () => {
    setLoadingTip(true);
    try {
      const { data, error } = await supabase.functions.invoke("daily-tips");
      if (error) throw error;
      setDailyTip(data.tip);
    } catch (error) {
      console.error("Error fetching daily tip:", error);
    } finally {
      setLoadingTip(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/dashboard");
  };

  const features = [
    {
      icon: Scan,
      title: "Analyze Skin",
      description: "AI-powered skin analysis and recommendations",
      link: "/analyze",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: Sparkles,
      title: "Virtual Try-On",
      description: "Try different makeup looks instantly",
      link: "/try-on",
      color: "from-blue-500/20 to-purple-500/20"
    },
    {
      icon: MessageSquare,
      title: "Beauty Chat",
      description: "Ask anything about beauty and skincare",
      link: "/chat",
      color: "from-pink-500/20 to-rose-500/20"
    },
    {
      icon: Heart,
      title: "Saved Looks",
      description: "Your favorite makeup combinations",
      link: "/recommendations",
      color: "from-rose-500/20 to-orange-500/20"
    }
  ];

  const MenuContent = () => (
    <div className="space-y-4 p-4">
      <Link to="/profile">
        <Button variant="ghost" className="w-full justify-start">
          <User className="mr-2 h-4 w-4" />
          Profile
        </Button>
      </Link>
      <Link to="/recommendations">
        <Button variant="ghost" className="w-full justify-start">
          <History className="mr-2 h-4 w-4" />
          History
        </Button>
      </Link>
      <div className="px-2 py-4 border-t border-border mt-4">
        <h3 className="font-semibold mb-2 flex items-center gap-2">
          <Info className="h-4 w-4" />
          About Us
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Glamara is your AI-powered beauty companion, designed to help you discover your unique beauty potential. We combine advanced technology with personalized recommendations to create a tailored experience that helps you look and feel your best every day.
        </p>
      </div>
      {user && (
        <Button variant="ghost" className="w-full justify-start text-destructive" onClick={handleSignOut}>
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-serif font-bold">Glamara</span>
          </Link>

          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link to="/profile">
                  <Avatar className="cursor-pointer hover:ring-2 ring-primary transition-all">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-primary-foreground">
                      {user.email?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Link>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <MenuContent />
                  </SheetContent>
                </Sheet>
              </>
            ) : (
              <>
                <Link to="/auth">
                  <Button variant="ghost">Sign In</Button>
                </Link>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <MenuContent />
                  </SheetContent>
                </Sheet>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-center">
            Welcome {user ? "back" : "to Glamara"}
          </h1>
          <p className="text-muted-foreground text-center mb-12 text-lg">
            Your personalized beauty journey starts here
          </p>

          {/* Daily Tip */}
          {user && dailyTip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <Card className="gradient-card p-6 shadow-elevated">
                <h2 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Your Daily Beauty Tip
                </h2>
                <p className="text-muted-foreground">{dailyTip}</p>
              </Card>
            </motion.div>
          )}

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link to={feature.link}>
                  <Card className={`p-6 h-full hover:shadow-elevated transition-all cursor-pointer group bg-gradient-to-br ${feature.color}`}>
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full gradient-button flex items-center justify-center group-hover:scale-110 transition-transform">
                        <feature.icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          {!user && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <Card className="p-8 gradient-card shadow-elevated inline-block">
                <h3 className="text-2xl font-semibold mb-4">Ready to transform your beauty routine?</h3>
                <Link to="/profile">
                  <Button className="gradient-button shadow-soft hover:shadow-elevated transition-smooth px-8 py-6 text-lg">
                    Create Your Profile
                  </Button>
                </Link>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
