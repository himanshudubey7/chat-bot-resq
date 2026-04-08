const mongoose = require('mongoose');

// 🔹 Replace with your MongoDB cluster URL
const MONGO_URI = "mongodb+srv://arjund030_db_user:VK3LMjk9OXzQXPWx@cluster0.yt1trsy.mongodb.net/?appName=Cluster0";

// 🔹 Define Schema (same as yours)
const restaurantSchema = new mongoose.Schema({
  name: String,
  rating: Number,
  totalMealsServed: Number,
  contactPerson: String,
  phone: String,
  address: String,
  currentSurplus: String
});

// 🔹 Model
const Restaurant =
  mongoose.models.Restaurant ||
  mongoose.model('Restaurant', restaurantSchema);

// 🔹 Sample Data (10 restaurants)
const restaurants = [
  {
    name: "Spice Garden",
    rating: 4.5,
    totalMealsServed: 1200,
    contactPerson: "Amit Sharma",
    phone: "9876543210",
    address: "Andheri West, Mumbai",
    currentSurplus: "25 meal boxes"
  },
  {
    name: "Urban Tadka",
    rating: 4.2,
    totalMealsServed: 980,
    contactPerson: "Neha Verma",
    phone: "9123456780",
    address: "Bandra East, Mumbai",
    currentSurplus: "15 plates of biryani"
  },
  {
    name: "Food Junction",
    rating: 4.0,
    totalMealsServed: 1500,
    contactPerson: "Rohit Mehta",
    phone: "9988776655",
    address: "Powai, Mumbai",
    currentSurplus: "30 sandwiches"
  },
  {
    name: "Green Bowl",
    rating: 4.7,
    totalMealsServed: 800,
    contactPerson: "Priya Singh",
    phone: "9090909090",
    address: "Juhu, Mumbai",
    currentSurplus: "20 salad bowls"
  },
  {
    name: "Desi Delight",
    rating: 4.3,
    totalMealsServed: 1100,
    contactPerson: "Karan Patel",
    phone: "9012345678",
    address: "Dadar, Mumbai",
    currentSurplus: "18 thali meals"
  },
  {
    name: "Cafe Aroma",
    rating: 4.6,
    totalMealsServed: 700,
    contactPerson: "Sneha Kapoor",
    phone: "9871234560",
    address: "Colaba, Mumbai",
    currentSurplus: "12 pastries"
  },
  {
    name: "Tandoori Nights",
    rating: 4.4,
    totalMealsServed: 1400,
    contactPerson: "Vikram Joshi",
    phone: "9998887776",
    address: "Malad, Mumbai",
    currentSurplus: "22 naan & curry combos"
  },
  {
    name: "Quick Bites",
    rating: 3.9,
    totalMealsServed: 600,
    contactPerson: "Anjali Gupta",
    phone: "8887776665",
    address: "Ghatkopar, Mumbai",
    currentSurplus: "10 burger meals"
  },
  {
    name: "Royal Feast",
    rating: 4.8,
    totalMealsServed: 2000,
    contactPerson: "Arjun Reddy",
    phone: "7776665554",
    address: "Lower Parel, Mumbai",
    currentSurplus: "40 buffet portions"
  },
  {
    name: "Healthy Bites",
    rating: 4.1,
    totalMealsServed: 500,
    contactPerson: "Meera Nair",
    phone: "6665554443",
    address: "Vashi, Navi Mumbai",
    currentSurplus: "16 protein bowls"
  }
];

// 🔹 Seed Function
async function seedDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Optional: Clear existing data
    await Restaurant.deleteMany({});
    console.log("🗑️ Old data removed");

    // Insert new data
    await Restaurant.insertMany(restaurants);
    console.log("🌱 Database seeded successfully!");

    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    mongoose.connection.close();
  }
}

// 🔹 Run script
seedDB();