# Web Scraping for Makeup Products - Implementation Guide

## Overview
This guide explains how to implement web scraping for makeup products in your Glamara application.

## Recommended Approach: Using Edge Functions

Since you have Lovable Cloud enabled, the best approach is to create a backend edge function that performs web scraping. This keeps your scraping logic secure and server-side.

### Option 1: Direct Web Scraping with Cheerio (Recommended)

For simple HTML scraping, you can use the `cheerio` library in an edge function:

**Example Edge Function** (`supabase/functions/scrape-products/index.ts`):

```typescript
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import * as cheerio from "https://esm.sh/cheerio@1.0.0-rc.12";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface Product {
  name: string;
  brand: string;
  price: string;
  image: string;
  url: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { url, selector } = await req.json();

    // Fetch the webpage
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
    });

    const html = await response.text();
    const $ = cheerio.load(html);

    const products: Product[] = [];

    // Example: Scrape product cards (adjust selectors based on target website)
    $(selector || ".product-card").each((_, element) => {
      const name = $(element).find(".product-name").text().trim();
      const brand = $(element).find(".product-brand").text().trim();
      const price = $(element).find(".product-price").text().trim();
      const image = $(element).find("img").attr("src") || "";
      const productUrl = $(element).find("a").attr("href") || "";

      if (name && price) {
        products.push({ name, brand, price, image, url: productUrl });
      }
    });

    return new Response(JSON.stringify({ products, count: products.length }), {
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Scraping error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
```

**Frontend Usage:**
```typescript
const scrapeProducts = async (targetUrl: string) => {
  const { data, error } = await supabase.functions.invoke('scrape-products', {
    body: { url: targetUrl, selector: '.product-item' }
  });
  
  if (error) {
    console.error('Error scraping:', error);
    return;
  }
  
  console.log('Scraped products:', data.products);
};
```

### Option 2: Using Firecrawl API (Advanced)

Firecrawl is a professional web scraping API that handles JavaScript-heavy sites, rate limiting, and provides clean data.

**Steps:**
1. Sign up at https://firecrawl.dev
2. Get your API key
3. Store it as a secret in Lovable Cloud backend
4. Create an edge function to use Firecrawl

**Example Edge Function:**
```typescript
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const FIRECRAWL_API_KEY = Deno.env.get("FIRECRAWL_API_KEY");

const handler = async (req: Request): Promise<Response> => {
  const { url } = await req.json();
  
  const response = await fetch("https://api.firecrawl.dev/v0/scrape", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${FIRECRAWL_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      url,
      pageOptions: {
        onlyMainContent: true
      }
    })
  });
  
  const data = await response.json();
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" }
  });
};

serve(handler);
```

### Option 3: Third-Party Product APIs

Instead of scraping, consider using official product APIs:

- **Amazon Product Advertising API**: Access millions of products
- **eBay API**: Product listings and details
- **Sephora API**: (if available for partners)
- **MakeupAPI**: Free makeup products API (https://makeup-api.herokuapp.com/)

**Example using MakeupAPI (No API key needed):**
```typescript
const fetchMakeupProducts = async (brand?: string, type?: string) => {
  let url = 'https://makeup-api.herokuapp.com/api/v1/products.json';
  
  const params = new URLSearchParams();
  if (brand) params.append('brand', brand);
  if (type) params.append('product_type', type);
  
  if (params.toString()) {
    url += '?' + params.toString();
  }
  
  const response = await fetch(url);
  const products = await response.json();
  return products;
};
```

## Legal and Ethical Considerations

⚠️ **Important:**
- Always check the website's `robots.txt` file
- Respect rate limits and add delays between requests
- Check the website's Terms of Service
- Consider using official APIs when available
- Add proper User-Agent headers
- Don't overload servers with too many requests

## Database Storage

After scraping, store products in your database:

```sql
CREATE TABLE makeup_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  brand TEXT,
  price DECIMAL(10,2),
  image_url TEXT,
  product_url TEXT,
  category TEXT,
  description TEXT,
  scraped_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
```

## Recommended Implementation Strategy

1. **Start with MakeupAPI** - It's free, legal, and has good data
2. **Build your database** - Store products for quick access
3. **Add manual curation** - Let users or admins add products
4. **If needed, add targeted scraping** - Only for specific brands/sites with permission

## Next Steps

Would you like me to implement:
1. An edge function using the free MakeupAPI?
2. A manual product management system?
3. Integration with a specific product database/API?

Let me know which approach you'd prefer!
