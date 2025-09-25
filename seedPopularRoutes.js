import mongoose from "mongoose";

import PopularRoute from "./models/popularRoute.model.js";
import slugify from "slugify";
import connectDB from "./config/db.js";




const routes = [
  // ==== North India ====
  { from: "Delhi", to: "Dehradun" },
  { from: "Delhi", to: "Jaipur" },
  { from: "Delhi", to: "Shimla" },
  { from: "Delhi", to: "Agra" },
  { from: "Delhi", to: "Rishikesh" },
  { from: "Delhi", to: "Haridwar" },
  { from: "Delhi", to: "Manali" },
  { from: "Delhi", to: "Mussoorie" },
  { from: "Delhi", to: "Aligarh" },
  { from: "Delhi", to: "Karnal" },
  { from: "Delhi", to: "Panipat" },
  { from: "Delhi", to: "Vrindavan" },
  { from: "Delhi", to: "Lucknow" },
  { from: "Delhi", to: "Kalka" },
  { from: "Delhi", to: "Chandigarh" },

  // ==== UP / Haryana / Punjab ====
  { from: "Agra", to: "Vrindavan" },
  { from: "Agra", to: "Bareilly" },
  { from: "Agra", to: "Ghaziabad" },
  { from: "Lucknow", to: "Ayodhya" },
  { from: "Lucknow", to: "Bareilly" },
  { from: "Lucknow", to: "Gorakhpur" },
  { from: "Lucknow", to: "Agra" },
  { from: "Katra", to: "Amritsar" },
  { from: "Pathankot", to: "McLeod Ganj" },
  { from: "Chandigarh", to: "Shimla" },
  { from: "Chandigarh", to: "Dehradun" },
  { from: "Chandigarh", to: "Amritsar" },
  { from: "Chandigarh", to: "Ludhiana" },
  { from: "Jalandhar", to: "Chandigarh" },

  // ==== Maharashtra & Gujarat ====
  { from: "Mumbai", to: "Pune" },
  { from: "Mumbai", to: "Nashik" },
  { from: "Mumbai", to: "Lonavla" },
  { from: "Mumbai", to: "Shirdi" },
  { from: "Mumbai", to: "Kolhapur" },
  { from: "Mumbai", to: "Aurangabad" },
  { from: "Mumbai", to: "Matheran" },
  { from: "Pune", to: "Ahmednagar" },
  { from: "Pune", to: "Aurangabad" },
  { from: "Pune", to: "Nashik" },
  { from: "Pune", to: "Kolhapur" },
  { from: "Pune", to: "Borivali" },
  { from: "Pune", to: "Mahabaleshwar" },
  { from: "Ahmedabad", to: "Vadodara" },
  { from: "Ahmedabad", to: "Rajkot" },
  { from: "Vadodara", to: "Bharuch" },
  { from: "Vadodara", to: "Narmada" },
  { from: "Surat", to: "Mumbai" },
  { from: "Nagpur", to: "Amravati" },
  { from: "Nagpur", to: "Chandrapur" },

  // ==== South India ====
  { from: "Bengaluru", to: "Mysuru" },
  { from: "Bengaluru", to: "Chennai" },
  { from: "Bengaluru", to: "Coorg" },
  { from: "Bengaluru", to: "Ooty" },
  { from: "Mysuru", to: "Ooty" },
  { from: "Mysuru", to: "Kodagu" },
  { from: "Chennai", to: "Mahabalipuram" },
  { from: "Chennai", to: "Puducherry" },
  { from: "Chennai", to: "Vellore" },
  { from: "Madurai", to: "Rameswaram" },
  { from: "Madurai", to: "Kodaikanal" },
  { from: "Kodaikanal", to: "Madurai" },
  { from: "Kodaikanal", to: "Kodai Road" },
  { from: "Rameswaram", to: "Madurai" },
  { from: "Rameswaram", to: "Kanyakumari" },
  { from: "Coimbatore", to: "Ooty" },
  { from: "Coimbatore", to: "Coonoor" },
  { from: "Coimbatore", to: "Kodaikanal" },
  { from: "Coimbatore", to: "Thalayathimund" },
  { from: "Mangalore", to: "Udupi" },
  { from: "Udupi", to: "Mangalore" },
];

const generateSlug = (from, to) =>
  slugify(`${from}-${to}`, { lower: true, strict: true });

const seedRoutes = async () => {
  try {
   await connectDB();

    // Clear existing data (optional)
    await PopularRoute.deleteMany();
    console.log("🗑️ Existing routes cleared");

    // Add slug to each route
    const routesWithSlugs = routes.map((r) => ({
      ...r,
      slug: generateSlug(r.from, r.to),
    }));

    // Insert new data
    await PopularRoute.insertMany(routesWithSlugs);
    console.log("🌱 Popular routes seeded successfully!");

    process.exit();
  } catch (error) {
    console.error("❌ Error seeding routes:", error);
    process.exit(1);
  }
};

seedRoutes();
