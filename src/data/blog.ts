export type BlogPost = {
  slug: string;
  category: string;
  kind: "news" | "blog";
  date: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  content: Array<{
    heading: string;
    paragraphs: string[];
  }>;
};

export const posts: BlogPost[] = [
  {
    slug: "waba-grill-opens-2020-location-in-riverside",
    category: "Community",
    kind: "news",
    date: "June 15, 2026",
    title: "WaBa Grill Opens 2020 Location in Riverside",
    excerpt: "A major milestone as the beloved rice bowl chain expands across Southern California.",
    image: "/images/news-donation.png",
    readTime: "3 min read",
    content: [
      {
        heading: "Growing with the community",
        paragraphs: [
          "WaBa Grill is proud to celebrate the opening of its newest Riverside location, marking an exciting milestone in our continued California growth.",
          "This new store brings our customizable, feel-good bowls to even more communities, making it easier than ever to enjoy fresh ingredients, bold flavors and a convenient meal that supports a balanced lifestyle."
        ]
      },
      {
        heading: "Built for everyday cravings",
        paragraphs: [
          "From lunch rushes to weekly family dinners, the Riverside location is designed to deliver the same fast service and fresh flavor guests expect from WaBa Grill.",
          "We’re grateful to the Riverside community for welcoming us and look forward to serving more bowls, more smiles and more memorable moments."
        ]
      }
    ]
  },
  {
    slug: "new-spicy-korean-bbq-bowl-hits-the-menu",
    category: "Menu Updates",
    kind: "news",
    date: "May 28, 2026",
    title: "New Spicy Korean BBQ Bowl Hits the Menu",
    excerpt: "Flame-grilled bowls with house-made sauce and fresh toppings.",
    image: "/images/bowl-grilled.png",
    readTime: "4 min read",
    content: [
      {
        heading: "Bold flavor, balanced ingredients",
        paragraphs: [
          "Our newest Korean BBQ-inspired bowl is packed with savory heat, fresh greens and perfectly grilled flavor. It’s a craveable option for guests looking for something satisfying, vibrant and easy to customize.",
          "The bowl pairs our signature rice and veggies with a house-made sauce crafted to bring just the right amount of spice and depth."
        ]
      },
      {
        heading: "Freshness first",
        paragraphs: [
          "Every bite is driven by the ingredients guests already know and love: crisp vegetables, warm rice and a balanced mix of flavor and texture.",
          "Whether you’re dining in or taking it on the go, this new bowl brings an extra kick without sacrificing the menu simplicity that makes WaBa so easy to love."
        ]
      }
    ]
  },
  {
    slug: "waba-grill-partners-with-local-schools-for-healthy-eating",
    category: "Community",
    kind: "news",
    date: "May 7, 2026",
    title: "WaBa Grill Partners with Local Schools for Healthy Eating",
    excerpt: "Bringing balanced, protein-packed meals to school wellness programs across LA County.",
    image: "/images/community.png",
    readTime: "4 min read",
    content: [
      {
        heading: "Investing in healthier food access",
        paragraphs: [
          "WaBa Grill is proud to partner with local schools to support healthier, more accessible lunch options for students and families.",
          "Through these collaborations, we’re helping bring fresh ingredients, balanced meals and easier access to nutritious food into everyday routines."
        ]
      },
      {
        heading: "Community-centered support",
        paragraphs: [
          "These partnerships reflect a larger effort to make wholesome eating more attainable and more connected to the communities we serve.",
          "We’re excited to continue working with schools, families and local organizations to support wellness in practical, meaningful ways."
        ]
      }
    ]
  },
  {
    slug: "named-top-fast-casual-chain-by-restaurant-business-magazine",
    category: "Community",
    kind: "news",
    date: "April 30, 2026",
    title: "Named Top Fast-Casual Chain by Restaurant Business Magazine",
    excerpt: "Recognized for quality ingredients, consistent growth and a guest-first experience.",
    image: "/images/lifestyle-sharing.png",
    readTime: "3 min read",
    content: [
      {
        heading: "A well-earned recognition",
        paragraphs: [
          "We’re honored to be recognized as a top fast-casual chain by Restaurant Business Magazine, a reflection of the dedication from our teams, franchise partners and loyal guests.",
          "This recognition reinforces what makes WaBa Grill special: a menu built around freshness, an experience guests trust and a culture rooted in service."
        ]
      },
      {
        heading: "Growing responsibly",
        paragraphs: [
          "As we continue expanding, our focus remains on quality and consistency. We’re grateful to every guest who keeps choosing fresh, flavorful meals and every team member who brings that experience to life each day.",
          "This milestone inspires us to keep building with care and intention."
        ]
      }
    ]
  },
  {
    slug: "franchise-opportunities-expand-to-texas-and-arizona",
    category: "Franchise",
    kind: "news",
    date: "April 18, 2026",
    title: "Franchise Opportunities Expand to Texas and Arizona",
    excerpt: "WaBa Grill announces plans to bring its signature bowls to more communities in the Southwest.",
    image: "/images/catering-bg.png",
    readTime: "5 min read",
    content: [
      {
        heading: "A stronger footprint",
        paragraphs: [
          "WaBa Grill is excited to expand franchise opportunities in Texas and Arizona, bringing our customizable bowls and fresh flavor to more communities in the Southwest.",
          "This next phase reflects both the strength of our brand and the growing demand for healthy convenience that still feels satisfying and craveable."
        ]
      },
      {
        heading: "Built for sustainable growth",
        paragraphs: [
          "Our franchise model is designed around quality, consistency and operational excellence — values that are central to how our guests experience WaBa Grill every day.",
          "We’re looking for partners who are passionate about serving their communities with fresh food and a warm, guest-first approach."
        ]
      }
    ]
  },
  {
    slug: "summer-grill-fest-buy-one-bowl-get-one-free-all-june",
    category: "Promotions",
    kind: "blog",
    date: "June 1, 2026",
    title: "Summer Grill Fest: Buy One Bowl, Get One Free All June",
    excerpt: "Celebrate the season with the fresh, flame-grilled favorites fans love most.",
    image: "/images/bowl-steak.png",
    readTime: "2 min read",
    content: [
      {
        heading: "A summer favorite",
        paragraphs: [
          "This June, we’re bringing back our most-loved summer offer: buy one bowl, get one free. It’s our way of celebrating the season with fresh, craveable meals that fit right into busy routines.",
          "Whether you’re grabbing lunch at work or planning your next easy dinner, this offer makes it even easier to mix in a little more flavor."
        ]
      },
      {
        heading: "Easy, fresh and fun",
        paragraphs: [
          "This promotion is a simple reminder that healthy, satisfying meals don’t need to be complicated.",
          "From citrusy proteins to crisp veggies and delicious sauces, this is the perfect time to try a favorite — or discover a new one."
        ]
      }
    ]
  },
  {
    slug: "mobile-app-redesign-brings-faster-ordering-and-rewards",
    category: "Innovation",
    kind: "blog",
    date: "March 6, 2026",
    title: "Mobile App Redesign Brings Faster Ordering and Rewards",
    excerpt: "A sleeker experience with real-time ordering, rewards tracking and personalized picks.",
    image: "/images/rewards-panel.png",
    readTime: "4 min read",
    content: [
      {
        heading: "A faster way to order",
        paragraphs: [
          "We’ve redesigned the WaBa Grill mobile experience to make ordering faster, simpler and more personal than ever before.",
          "The updated app helps guests build favorites, track points and move through checkout with less friction, no matter how busy their day is."
        ]
      },
      {
        heading: "More convenient rewards",
        paragraphs: [
          "With streamlined ordering and better visibility into your rewards, guests can enjoy a more intuitive experience from pickup to checkout.",
          "The result is a digital experience that keeps pace with the convenience our food is known for."
        ]
      }
    ]
  },
  {
    slug: "waba-grill-celebrates-30-years-of-flame-grilled-goodness",
    category: "Community",
    kind: "blog",
    date: "February 19, 2026",
    title: "WaBa Grill Celebrates 30 Years of Flame-Grilled Goodness",
    excerpt: "Three decades of wholesome meals, memorable moments and community-driven growth.",
    image: "/images/bowl-chicken.png",
    readTime: "6 min read",
    content: [
      {
        heading: "A legacy of flavor",
        paragraphs: [
          "For 30 years, WaBa Grill has served fresh meals built around balance, flavor and community connection.",
          "From our earliest bowls to today’s broad menu, we’ve stayed true to the idea that healthy food should be accessible, energizing and deeply satisfying."
        ]
      },
      {
        heading: "Thank you to our guests",
        paragraphs: [
          "We’re grateful to every guest, team member and franchise partner who has helped shape our story over the last three decades.",
          "This milestone is a celebration of all the people who made WaBa Grill a part of everyday life across the communities we serve."
        ]
      }
    ]
  },
  {
    slug: "going-green-new-eco-friendly-packaging-rolls-out-nationwide",
    category: "Sustainability",
    kind: "blog",
    date: "January 31, 2026",
    title: "Going Green: New Eco-Friendly Packaging Rolls Out Nationwide",
    excerpt: "Our new packaging reduces waste while keeping quality and convenience front and center.",
    image: "/images/bowl-grilled.png",
    readTime: "3 min read",
    content: [
      {
        heading: "Thoughtful packaging for everyday use",
        paragraphs: [
          "As part of our ongoing sustainability efforts, we’re rolling out new eco-friendly packaging across the WaBa Grill system.",
          "The updated materials are designed to reduce waste while preserving the convenience and quality guests expect from every order."
        ]
      },
      {
        heading: "A better way to serve",
        paragraphs: [
          "We’re committed to making better choices across our operations and making it easier for guests to feel good about their meal from first bite to final disposal.",
          "This step is just one part of our broader effort to build a more responsible and resilient future."
        ]
      }
    ]
  },
  {
    slug: "new-location-opens-in-downtown-long-beach",
    category: "Community",
    kind: "news",
    date: "January 12, 2026",
    title: "New Location Opens in Downtown Long Beach",
    excerpt: "Fresh bowls, easy pickup and a warm welcome for the newest WaBa community.",
    image: "/images/catering-bg.png",
    readTime: "3 min read",
    content: [
      {
        heading: "Welcoming Long Beach",
        paragraphs: [
          "We’re thrilled to welcome guests to our newest location in Downtown Long Beach, bringing the WaBa Grill experience to a new neighborhood full of hustle, flavor and community.",
          "This opening reflects the continued growth of a brand built around accessible, fresh, feel-good meals."
        ]
      },
      {
        heading: "Prepared for the pace of the city",
        paragraphs: [
          "The new store is designed for quick lunches, busy dinners and on-the-go cravings. It’s a convenient, welcoming destination for guests looking for fresh, customizable bowls and sides.",
          "As always, our goal is simple: serve quality food with a smile and help make healthy choices easy."
        ]
      }
    ]
  },
  {
    slug: "chef-spotlight-fresh-flavors-from-our-test-kitchen",
    category: "Menu Updates",
    kind: "blog",
    date: "December 4, 2025",
    title: "Chef Spotlight: Fresh Flavors from Our Test Kitchen",
    excerpt: "A behind-the-scenes look at the menu experiments shaping the next wave of favorites.",
    image: "/images/bowl-steak.png",
    readTime: "4 min read",
    content: [
      {
        heading: "Exploring new combinations",
        paragraphs: [
          "Our culinary team is always testing new flavor combinations, balance points and proteins to keep the menu fresh without losing the ingredients guests love most.",
          "This month’s spotlight focuses on the experimentation happening in our test kitchen, where we’re pushing flavor while staying grounded in healthy, satisfying options."
        ]
      },
      {
        heading: "The next wave of favorites",
        paragraphs: [
          "From vibrant sauces to fresh produce pairings, the menu evolves with the guest experience in mind — always approachable, always craveable and always valuable.",
          "These new ideas reflect our commitment to flavor innovation that feels both exciting and familiar."
        ]
      }
    ]
  },
  {
    slug: "new-meal-bundles-help-busy-families-eat-better",
    category: "Promotions",
    kind: "blog",
    date: "November 14, 2025",
    title: "New Meal Bundles Help Busy Families Eat Better",
    excerpt: "Easy, family-friendly combos make fresh, balanced meals more achievable than ever.",
    image: "/images/news-donation.png",
    readTime: "3 min read",
    content: [
      {
        heading: "Simple meals, less stress",
        paragraphs: [
          "We’ve introduced new family meal bundles designed to make healthy eating more accessible for busy households.",
          "These combinations bring together fresh ingredients, satisfying protein and easy-to-customize options that fit real life — without sacrificing flavor."
        ]
      },
      {
        heading: "Built for the week ahead",
        paragraphs: [
          "Whether it’s a quick dinner after work or a lunch plan for the week, these bundles are meant to help families stay nourished and make smart food choices with less effort.",
          "We’re proud to keep building simpler ways to enjoy fresh, balanced meals every day."
        ]
      }
    ]
  }
];

export const featuredPost = posts[0];
