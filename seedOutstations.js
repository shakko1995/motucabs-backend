import mongoose from "mongoose";

import Outstation from "./models/outstationModel.js";
import connectDB from "./config/db.js";


// ✅ Sirf name aur slug
  const cities = [
  // NCR & Metro
  { name: "Delhi", slug: "delhi" },
  { name: "Gurgaon", slug: "gurgaon" },
  { name: "Noida", slug: "noida" },
  { name: "Ghaziabad", slug: "ghaziabad" },
  { name: "Faridabad", slug: "faridabad" },
  { name: "Jaipur", slug: "jaipur" },
  { name: "Chandigarh", slug: "chandigarh" },
  { name: "Lucknow", slug: "lucknow" },
  { name: "Agra", slug: "agra" },
  { name: "Varanasi", slug: "varanasi" },
  { name: "Kanpur", slug: "kanpur" },
  { name: "Allahabad", slug: "allahabad" },
  { name: "Mathura", slug: "mathura" },
  { name: "Vrindavan", slug: "vrindavan" },
  { name: "Aligarh", slug: "aligarh" },
  { name: "Meerut", slug: "meerut" },
  { name: "Bareilly", slug: "bareilly" },
  { name: "Moradabad", slug: "moradabad" },
  { name: "Saharanpur", slug: "saharanpur" },
  { name: "Dehradun", slug: "dehradun" },
  { name: "Haridwar", slug: "haridwar" },
  { name: "Rishikesh", slug: "rishikesh" },
  { name: "Mussoorie", slug: "mussoorie" },
  { name: "Nainital", slug: "nainital" },
  { name: "Almora", slug: "almora" },
  { name: "Pithoragarh", slug: "pithoragarh" },
  { name: "Manali", slug: "manali" },
  { name: "Shimla", slug: "shimla" },
  { name: "Kullu", slug: "kullu" },
  { name: "Dharamshala", slug: "dharamshala" },
  { name: "McLeodganj", slug: "mcleodganj" },
  { name: "Amritsar", slug: "amritsar" },
  { name: "Ludhiana", slug: "ludhiana" },
  { name: "Jalandhar", slug: "jalandhar" },
  { name: "Patiala", slug: "patiala" },
  { name: "Bhatinda", slug: "bhatinda" },

  // Rajasthan
  { name: "Udaipur", slug: "udaipur" },
  { name: "Jodhpur", slug: "jodhpur" },
  { name: "Jaisalmer", slug: "jaisalmer" },
  { name: "Bikaner", slug: "bikaner" },
  { name: "Ajmer", slug: "ajmer" },
  { name: "Pushkar", slug: "pushkar" },
  { name: "Mount Abu", slug: "mount-abu" },
  { name: "Kota", slug: "kota" },
  { name: "Alwar", slug: "alwar" },

  // Gujarat
  { name: "Ahmedabad", slug: "ahmedabad" },
  { name: "Surat", slug: "surat" },
  { name: "Vadodara", slug: "vadodara" },
  { name: "Rajkot", slug: "rajkot" },
  { name: "Jamnagar", slug: "jamnagar" },
  { name: "Dwarka", slug: "dwarka" },
  { name: "Somnath", slug: "somnath" },
  { name: "Gir", slug: "gir" },
  { name: "Bhavnagar", slug: "bhavnagar" },
  { name: "Kutch", slug: "kutch" },

  // Maharashtra
  { name: "Mumbai", slug: "mumbai" },
  { name: "Pune", slug: "pune" },
  { name: "Nagpur", slug: "nagpur" },
  { name: "Nashik", slug: "nashik" },
  { name: "Aurangabad", slug: "aurangabad" },
  { name: "Shirdi", slug: "shirdi" },
  { name: "Kolhapur", slug: "kolhapur" },
  { name: "Satara", slug: "satara" },
  { name: "Mahabaleshwar", slug: "mahabaleshwar" },
  { name: "Lonavala", slug: "lonavala" },

  // MP
  { name: "Bhopal", slug: "bhopal" },
  { name: "Indore", slug: "indore" },
  { name: "Gwalior", slug: "gwalior" },
  { name: "Ujjain", slug: "ujjain" },
  { name: "Jabalpur", slug: "jabalpur" },
  { name: "Khajuraho", slug: "khajuraho" },
  { name: "Sanchi", slug: "sanchi" },

  // Bihar & Jharkhand
  { name: "Patna", slug: "patna" },
  { name: "Gaya", slug: "gaya" },
  { name: "Nalanda", slug: "nalanda" },
  { name: "Ranchi", slug: "ranchi" },
  { name: "Jamshedpur", slug: "jamshedpur" },
  { name: "Bodh Gaya", slug: "bodh-gaya" },

  // Bengal & East
  { name: "Kolkata", slug: "kolkata" },
  { name: "Siliguri", slug: "siliguri" },
  { name: "Darjeeling", slug: "darjeeling" },
  { name: "Kalimpong", slug: "kalimpong" },
  { name: "Gangtok", slug: "gangtok" },
  { name: "Puri", slug: "puri" },
  { name: "Bhubaneswar", slug: "bhubaneswar" },
  { name: "Cuttack", slug: "cuttack" },
  { name: "Konark", slug: "konark" },

  // South India
  { name: "Bengaluru", slug: "bengaluru" },
  { name: "Mysore", slug: "mysore" },
  { name: "Mangalore", slug: "mangalore" },
  { name: "Hubli", slug: "hubli" },
  { name: "Belgaum", slug: "belgaum" },
  { name: "Hampi", slug: "hampi" },
  { name: "Hyderabad", slug: "hyderabad" },
  { name: "Warangal", slug: "warangal" },
  { name: "Chennai", slug: "chennai" },
  { name: "Madurai", slug: "madurai" },
  { name: "Rameswaram", slug: "rameswaram" },
  { name: "Kanyakumari", slug: "kanyakumari" },
  { name: "Coimbatore", slug: "coimbatore" },
  { name: "Ooty", slug: "ooty" },
  { name: "Kodaikanal", slug: "kodaikanal" },
  { name: "Pondicherry", slug: "pondicherry" },
  { name: "Tirupati", slug: "tirupati" },
  { name: "Vellore", slug: "vellore" },

  // Kerala
  { name: "Kochi", slug: "kochi" },
  { name: "Trivandrum", slug: "trivandrum" },
  { name: "Kumarakom", slug: "kumarakom" },
  { name: "Alleppey", slug: "alleppey" },
  { name: "Thekkady", slug: "thekkady" },
  { name: "Munnar", slug: "munnar" },
  { name: "Calicut", slug: "calicut" },
  { name: "Thrissur", slug: "thrissur" },
  { name: "Kannur", slug: "kannur" },

  // North-East
  { name: "Guwahati", slug: "guwahati" },
  { name: "Shillong", slug: "shillong" },
  { name: "Cherrapunji", slug: "cherrapunji" },
  { name: "Imphal", slug: "imphal" },
  { name: "Aizawl", slug: "aizawl" },
  { name: "Agartala", slug: "agartala" },
  { name: "Dimapur", slug: "dimapur" },
  { name: "Itanagar", slug: "itanagar" },
  { name: "Kohima", slug: "kohima" },

  // Goa
  { name: "Goa", slug: "goa" },
];


const seedOutstations = async () => {
  try {
    await connectDB();

    // Purana data delete
    await Outstation.deleteMany();

    

    await Outstation.insertMany(cities);

    console.log("✅ Outstations seeded successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedOutstations();
