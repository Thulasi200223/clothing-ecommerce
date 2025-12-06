import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

// ✅ Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected for seeding"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err);
    process.exit(1);
  });

// ✅ 54 demo products (9 categories × 6 each)
const products = [
  // 🧍‍♂️ MEN (6)
  { name: "Men T-Shirt", description: "Cotton T-shirt", price: 2500, image: "/images/men1.jpg", category: "Men", sizes: ["S", "M", "L", "XL"] },
  { name: "Men Polo Shirt", description: "Polo shirt", price: 3000, image: "/images/men2.jpg", category: "Men", sizes: ["M", "L"] },
  { name: "Men Formal Shirt", description: "Formal wear", price: 4000, image: "/images/men3.jpg", category: "Men", sizes: ["S", "M", "L", "XL"] },
  { name: "Men Hoodie", description: "Winter hoodie", price: 5000, image: "/images/men4.jpg", category: "Men", sizes: ["M", "L", "XL"] },
  { name: "Men Jeans", description: "Slim fit jeans", price: 4500, image: "/images/men5.jpg", category: "Men", sizes: ["M", "L", "XL"] },
  { name: "Men Jacket", description: "Leather jacket", price: 7000, image: "/images/men6.jpg", category: "Men", sizes: ["L", "XL"] },

  // 👗 WOMEN (6)
  { name: "Women Dress", description: "Floral dress", price: 3500, image: "/images/women1.jpg", category: "Women", sizes: ["S", "M", "L"] },
  { name: "Women Saree", description: "Traditional saree", price: 5500, image: "/images/women2.jpg", category: "Women", sizes: ["Free Size"] },
  { name: "Women Top", description: "Printed top", price: 2800, image: "/images/women3.jpg", category: "Women", sizes: ["S", "M", "L"] },
  { name: "Women Skirt", description: "Cotton skirt", price: 3200, image: "/images/women4.jpg", category: "Women", sizes: ["S", "M", "L"] },
  { name: "Women Kurti", description: "Ethnic kurti", price: 4000, image: "/images/women5.jpg", category: "Women", sizes: ["M", "L", "XL"] },
  { name: "Women Jeans", description: "Stretch denim", price: 4200, image: "/images/women6.jpg", category: "Women", sizes: ["S", "M", "L", "XL"] },

  // 🧍‍♂️🧍‍♀️ UNISEX (6)
  { name: "Unisex Hoodie", description: "Soft fleece", price: 3800, image: "/images/unisex1.jpg", category: "Unisex", sizes: ["S", "M", "L", "XL"] },
  { name: "Unisex Jacket", description: "Bomber jacket", price: 6000, image: "/images/unisex2.jpg", category: "Unisex", sizes: ["M", "L", "XL"] },
  { name: "Unisex T-Shirt", description: "Casual tee", price: 2500, image: "/images/unisex3.jpg", category: "Unisex", sizes: ["S", "M", "L", "XL"] },
  { name: "Unisex Tracksuit", description: "Gym tracksuit", price: 6500, image: "/images/unisex4.jpg", category: "Unisex", sizes: ["M", "L", "XL"] },
  { name: "Unisex Sweatshirt", description: "Cotton sweatshirt", price: 3500, image: "/images/unisex5.jpg", category: "Unisex", sizes: ["M", "L"] },
  { name: "Unisex Cap", description: "Cool cap", price: 1500, image: "/images/unisex6.jpg", category: "Unisex", sizes: ["Free Size"] },

  // 👖 DENIMS (6)
  { name: "Denim Jacket", description: "Classic denim", price: 5000, image: "/images/denim1.jpg", category: "Denims", sizes: ["M", "L", "XL"] },
  { name: "Denim Shirt", description: "Blue denim shirt", price: 4000, image: "/images/denim2.jpg", category: "Denims", sizes: ["S", "M", "L"] },
  { name: "Denim Jeans", description: "Slim jeans", price: 4500, image: "/images/denim3.jpg", category: "Denims", sizes: ["M", "L", "XL"] },
  { name: "Ripped Jeans", description: "Stylish ripped", price: 4800, image: "/images/denim4.jpg", category: "Denims", sizes: ["S", "M", "L"] },
  { name: "Black Denim Pants", description: "Casual wear", price: 4300, image: "/images/denim5.jpg", category: "Denims", sizes: ["M", "L"] },
  { name: "Denim Shorts", description: "Summer shorts", price: 3500, image: "/images/denim6.jpg", category: "Denims", sizes: ["S", "M", "L"] },

  // 🧒 KIDS (6)
  { name: "Kids T-Shirt", description: "Soft cotton", price: 1800, image: "/images/kids1.jpg", category: "Kids", sizes: ["S", "M"] },
  { name: "Kids Jeans", description: "Comfortable jeans", price: 2200, image: "/images/kids2.jpg", category: "Kids", sizes: ["S", "M"] },
  { name: "Kids Frock", description: "Floral frock", price: 2500, image: "/images/kids3.jpg", category: "Kids", sizes: ["S", "M"] },
  { name: "Kids Hoodie", description: "Warm hoodie", price: 2800, image: "/images/kids4.jpg", category: "Kids", sizes: ["S", "M"] },
  { name: "Kids Shorts", description: "Cotton shorts", price: 2000, image: "/images/kids5.jpg", category: "Kids", sizes: ["S", "M"] },
  { name: "Kids Jacket", description: "Trendy jacket", price: 3000, image: "/images/kids6.jpg", category: "Kids", sizes: ["S", "M"] },

  // 🤰 PREGNANCY WEAR (6)
  { name: "Maternity Gown", description: "Elegant maternity gown", price: 6500, image: "/images/preg1.jpg", category: "Pregnancy Wear", sizes: ["M", "L", "XL"] },
  { name: "Maternity Frock", description: "Comfortable cotton frock", price: 4500, image: "/images/preg2.jpg", category: "Pregnancy Wear", sizes: ["S", "M", "L"] },
  { name: "Pregnancy Maxi Dress", description: "Soft floral maxi dress", price: 5500, image: "/images/preg3.jpg", category: "Pregnancy Wear", sizes: ["M", "L", "XL"] },
  { name: "Feeding Dress", description: "Designed for nursing moms", price: 4800, image: "/images/preg4.jpg", category: "Pregnancy Wear", sizes: ["S", "M", "L", "XL"] },
  { name: "Maternity Kurti", description: "Stretchable ethnic kurti", price: 5200, image: "/images/preg5.jpg", category: "Pregnancy Wear", sizes: ["M", "L"] },
  { name: "Pregnancy Nightwear", description: "Soft cotton night dress", price: 3800, image: "/images/preg6.jpg", category: "Pregnancy Wear", sizes: ["S", "M", "L"] },

  // 🎎 CULTURAL DRESS (6)
  { name: "Cultural Saree", description: "Elegant saree", price: 5500, image: "/images/cultural1.jpg", category: "Cultural Dress", sizes: ["Free Size"] },
  { name: "Half Saree", description: "Beautiful half saree", price: 6000, image: "/images/cultural2.jpg", category: "Cultural Dress", sizes: ["M", "L"] },
  { name: "Lehenga Choli", description: "Festive wear lehenga", price: 7000, image: "/images/cultural3.jpg", category: "Cultural Dress", sizes: ["S", "M", "L"] },
  { name: "Sherwani", description: "Royal sherwani", price: 8000, image: "/images/cultural4.jpg", category: "Cultural Dress", sizes: ["M", "L", "XL"] },
  { name: "Kurta Pajama", description: "Traditional men's wear", price: 5800, image: "/images/cultural5.jpg", category: "Cultural Dress", sizes: ["M", "L", "XL"] },
  { name: "Dupatta", description: "Silk dupatta", price: 2500, image: "/images/cultural6.jpg", category: "Cultural Dress", sizes: ["Free Size"] },

  // 🌟 NEW ARRIVAL (6)
  { name: "Evening Gown", description: "Stylish evening gown", price: 8000, image: "/images/new1.jpg", category: "New Arrival", sizes: ["S", "M", "L"] },
  { name: "Trendy Blazer", description: "Modern fit blazer", price: 9000, image: "/images/new2.jpg", category: "New Arrival", sizes: ["M", "L", "XL"] },
  { name: "Party Dress", description: "Perfect for night outs", price: 7500, image: "/images/new3.jpg", category: "New Arrival", sizes: ["S", "M", "L"] },
  { name: "Graphic Tee", description: "Trendy streetwear tee", price: 2800, image: "/images/new4.jpg", category: "New Arrival", sizes: ["S", "M", "L", "XL"] },
  { name: "Denim Dress", description: "Casual denim dress", price: 6000, image: "/images/new5.jpg", category: "New Arrival", sizes: ["M", "L"] },
  { name: "Casual Shorts", description: "Comfortable daily wear shorts", price: 3500, image: "/images/new6.jpg", category: "New Arrival", sizes: ["S", "M", "L"] },

  // 👔 FORMAL (6)
  { name: "Formal Blazer", description: "Premium business blazer", price: 9500, image: "/images/formal1.jpg", category: "Formal", sizes: ["M", "L", "XL"] },
  { name: "Formal Trousers", description: "Slim-fit trousers", price: 5500, image: "/images/formal2.jpg", category: "Formal", sizes: ["M", "L", "XL"] },
  { name: "Formal Shirt", description: "Cotton office shirt", price: 4500, image: "/images/formal3.jpg", category: "Formal", sizes: ["S", "M", "L", "XL"] },
  { name: "Formal Suit", description: "3-piece professional suit", price: 12000, image: "/images/formal4.jpg", category: "Formal", sizes: ["M", "L", "XL"] },
  { name: "Formal Shoes", description: "Classic leather shoes", price: 8500, image: "/images/formal5.jpg", category: "Formal", sizes: ["8", "9", "10"] },
  { name: "Formal Belt", description: "Genuine leather belt", price: 2500, image: "/images/formal6.jpg", category: "Formal", sizes: ["Free Size"] },
];

// ✅ Insert products
const seedProducts = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ 54 Products inserted successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding products:", error);
    process.exit(1);
  }
};

mongoose.connection.once("open", seedProducts);
