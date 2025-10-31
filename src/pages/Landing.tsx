import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="mb-8 inline-block"
        >
          <div className="w-24 h-24 rounded-full gradient-button flex items-center justify-center shadow-elevated">
            <Sparkles className="w-12 h-12 text-primary-foreground" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-5xl md:text-7xl font-serif font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent"
        >
          Glamara
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          Your Personal AI Beauty Assistant. Analyze your skin, try virtual makeup,
          and get personalized beauty recommendations powered by AI.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center"
        >
          <Link to="/auth">
            <Button className="gradient-button shadow-soft hover:shadow-elevated transition-smooth text-lg px-8 py-6">
              Get Started
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
        >
          <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border">
            <h3 className="font-semibold text-lg mb-2">AI Skin Analysis</h3>
            <p className="text-sm text-muted-foreground">
              Advanced AI technology analyzes your skin and provides personalized insights
            </p>
          </div>
          <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border">
            <h3 className="font-semibold text-lg mb-2">Virtual Try-On</h3>
            <p className="text-sm text-muted-foreground">
              See how different makeup looks on you before you buy
            </p>
          </div>
          <div className="p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border">
            <h3 className="font-semibold text-lg mb-2">Beauty Chatbot</h3>
            <p className="text-sm text-muted-foreground">
              Get instant answers to all your beauty and skincare questions
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Landing;
