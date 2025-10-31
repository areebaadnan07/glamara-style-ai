import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, ShoppingBag, Heart, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const Recommendations = () => {
  const recommendations = [
    {
      category: "Foundation",
      products: [
        {
          name: "Luscious Matte Foundation",
          shade: "Medium Beige",
          brand: "Luscious Cosmetics",
          price: "PKR 1,299",
          link: "https://daraz.pk",
          image: "🎨",
        },
        {
          name: "WB Flawless Foundation",
          shade: "Natural Tan",
          brand: "WB by Hemani",
          price: "PKR 899",
          link: "https://bagallery.com",
          image: "🎨",
        },
      ],
    },
    {
      category: "Lipstick",
      products: [
        {
          name: "Sapphire Velvet Matte Lipstick",
          shade: "Rose Mauve",
          brand: "Sapphire Beauty",
          price: "PKR 650",
          link: "https://daraz.pk",
          image: "💄",
        },
        {
          name: "Luscious Lip Gloss",
          shade: "Pink Blush",
          brand: "Luscious Cosmetics",
          price: "PKR 499",
          link: "https://daraz.pk",
          image: "💄",
        },
      ],
    },
    {
      category: "Blush",
      products: [
        {
          name: "WB Cream Blush",
          shade: "Peachy Glow",
          brand: "WB by Hemani",
          price: "PKR 599",
          link: "https://bagallery.com",
          image: "🌸",
        },
      ],
    },
  ];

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
            Your Personalized Recommendations
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Based on your skin tone: <span className="font-semibold text-foreground">Medium</span> | 
            Skin type: <span className="font-semibold text-foreground">Normal</span> | 
            Event: <span className="font-semibold text-foreground">Wedding</span>
          </p>
        </motion.div>

        {/* Analysis Summary */}
        <Card className="gradient-card p-6 shadow-soft mb-8 border-2 border-accent/20">
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Skin Tone</h4>
              <p className="text-lg font-semibold text-card-foreground">Medium Beige</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Skin Type</h4>
              <p className="text-lg font-semibold text-card-foreground">Normal</p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Undertone</h4>
              <p className="text-lg font-semibold text-card-foreground">Warm</p>
            </div>
          </div>
        </Card>

        {/* Product Recommendations */}
        <div className="space-y-8">
          {recommendations.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <h2 className="text-2xl font-serif font-semibold mb-4 text-foreground">
                {category.category}
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {category.products.map((product, pIdx) => (
                  <Card
                    key={pIdx}
                    className="gradient-card p-6 shadow-soft hover:shadow-elevated transition-smooth"
                  >
                    <div className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg bg-primary/10 flex items-center justify-center text-4xl flex-shrink-0">
                        {product.image}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-card-foreground mb-1 truncate">
                          {product.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-1">
                          {product.brand}
                        </p>
                        <p className="text-sm font-medium text-primary mb-2">
                          Shade: {product.shade}
                        </p>
                        <p className="text-lg font-bold text-foreground mb-3">
                          {product.price}
                        </p>
                        
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="gradient-button flex-1"
                            onClick={() => window.open(product.link, '_blank')}
                          >
                            <ShoppingBag className="mr-2 h-4 w-4" />
                            Buy Now
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-primary hover:bg-primary/10"
                          >
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Shopping Links */}
        <Card className="gradient-card p-6 shadow-soft mt-8">
          <h3 className="text-xl font-serif font-semibold mb-4 text-card-foreground">
            Where to Buy
          </h3>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              className="border-primary hover:bg-primary/10"
              onClick={() => window.open('https://daraz.pk', '_blank')}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Shop on Daraz
            </Button>
            <Button
              variant="outline"
              className="border-primary hover:bg-primary/10"
              onClick={() => window.open('https://bagallery.com', '_blank')}
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Shop on Bagallery
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Recommendations;
