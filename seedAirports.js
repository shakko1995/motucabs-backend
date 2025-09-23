// seedAirports.js
import mongoose from "mongoose";
import Airport from "./models/airport.model.js";
import connectDB from "./config/db.js";


const airports = [
  { name: "Delhi Airport", slug: "delhi-airport", city: "Delhi", state: "Delhi" },
  { name: "Agra Airport", slug: "agra-airport", city: "Agra", state: "Uttar Pradesh" },
  { name: "Bareilly Airport", slug: "bareilly-airport", city: "Bareilly", state: "Uttar Pradesh" },
  { name: "Amritsar Airport", slug: "amritsar-airport", city: "Amritsar", state: "Punjab" },
  { name: "Pathankot Airport", slug: "pathankot-airport", city: "Pathankot", state: "Punjab" },
  { name: "Haldwani Airport", slug: "haldwani-airport", city: "Haldwani", state: "Uttarakhand" },
  { name: "Srinagar Airport", slug: "srinagar-airport", city: "Srinagar", state: "Jammu and Kashmir" },
  { name: "Raebareli Airport", slug: "raebareli-airport", city: "Raebareli", state: "Uttar Pradesh" },
  { name: "Azamgarh Airport", slug: "azamgarh-airport", city: "Azamgarh", state: "Uttar Pradesh" },
  { name: "Ahmedabad Airport", slug: "ahmedabad-airport", city: "Ahmedabad", state: "Gujarat" },
  { name: "Vadodara Airport", slug: "vadodara-airport", city: "Vadodara", state: "Gujarat" },
  { name: "Jamnagar Airport", slug: "jamnagar-airport", city: "Jamnagar", state: "Gujarat" },
  { name: "Goa Velha Airport", slug: "goa-velha-airport", city: "Goa Velha", state: "Goa" },
  { name: "Jabalpur Airport", slug: "jabalpur-airport", city: "Jabalpur", state: "Madhya Pradesh" },
  { name: "Raipur Airport", slug: "raipur-airport", city: "Raipur", state: "Chhattisgarh" },
  { name: "Hyderabad Airport", slug: "hyderabad-airport", city: "Hyderabad", state: "Telangana" },
  { name: "Vellore Airport", slug: "vellore-airport", city: "Vellore", state: "Tamil Nadu" },
  { name: "Mangalore Airport", slug: "mangalore-airport", city: "Mangalore", state: "Karnataka" },
  { name: "Visakhapatnam Airport", slug: "visakhapatnam-airport", city: "Visakhapatnam", state: "Andhra Pradesh" },
  { name: "Rajahmundry Airport", slug: "rajahmundry-airport", city: "Rajahmundry", state: "Andhra Pradesh" },
  { name: "Jamshedpur Airport", slug: "jamshedpur-airport", city: "Jamshedpur", state: "Jharkhand" },
  { name: "Siliguri Airport", slug: "siliguri-airport", city: "Siliguri", state: "West Bengal" },
  { name: "Motihari Airport", slug: "motihari-airport", city: "Motihari", state: "Bihar" },
  { name: "Guwahati Airport", slug: "guwahati-airport", city: "Guwahati", state: "Assam" },

  { name: "Jaipur Airport", slug: "jaipur-airport", city: "Jaipur", state: "Rajasthan" },
  { name: "Dehradun Airport", slug: "dehradun-airport", city: "Dehradun", state: "Uttarakhand" },
  { name: "Varanasi Airport", slug: "varanasi-airport", city: "Varanasi", state: "Uttar Pradesh" },
  { name: "Prayagraj Airport", slug: "prayagraj-airport", city: "Prayagraj", state: "Uttar Pradesh" },
  { name: "Udaipur Airport", slug: "udaipur-airport", city: "Udaipur", state: "Rajasthan" },
  { name: "Jodhpur Airport", slug: "jodhpur-airport", city: "Jodhpur", state: "Rajasthan" },
  { name: "Jammu Airport", slug: "jammu-airport", city: "Jammu", state: "Jammu and Kashmir" },
  { name: "Kullu Airport", slug: "kullu-airport", city: "Kullu", state: "Himachal Pradesh" },
  { name: "Pune Airport", slug: "pune-airport", city: "Pune", state: "Maharashtra" },
  { name: "Shirdi Airport", slug: "shirdi-airport", city: "Shirdi", state: "Maharashtra" },
  { name: "Surat Airport", slug: "surat-airport", city: "Surat", state: "Gujarat" },
  { name: "Diu Airport", slug: "diu-airport", city: "Diu", state: "Daman and Diu" },
  { name: "Bhavnagar Airport", slug: "bhavnagar-airport", city: "Bhavnagar", state: "Gujarat" },
  { name: "Gwalior Airport", slug: "gwalior-airport", city: "Gwalior", state: "Madhya Pradesh" },
  { name: "Khajuraho Airport", slug: "khajuraho-airport", city: "Khajuraho", state: "Madhya Pradesh" },
  { name: "Bengaluru Airport", slug: "bengaluru-airport", city: "Bengaluru", state: "Karnataka" },
  { name: "Madurai Airport", slug: "madurai-airport", city: "Madurai", state: "Tamil Nadu" },
  { name: "Vijayawada Airport", slug: "vijayawada-airport", city: "Vijayawada", state: "Andhra Pradesh" },
  { name: "Salem Airport", slug: "salem-airport", city: "Salem", state: "Tamil Nadu" },
  { name: "Kolkata Airport", slug: "kolkata-airport", city: "Kolkata", state: "West Bengal" },
  { name: "Ranchi Airport", slug: "ranchi-airport", city: "Ranchi", state: "Jharkhand" },
  { name: "Muzaffarpur Airport", slug: "muzaffarpur-airport", city: "Muzaffarpur", state: "Bihar" },
  { name: "Darbhanga Airport", slug: "darbhanga-airport", city: "Darbhanga", state: "Bihar" },
  { name: "Thiruvananthapuram Airport", slug: "thiruvananthapuram-airport", city: "Thiruvananthapuram", state: "Kerala" },

  { name: "Chandigarh Airport", slug: "chandigarh-airport", city: "Chandigarh", state: "Chandigarh" },
  { name: "Lucknow Airport", slug: "lucknow-airport", city: "Lucknow", state: "Uttar Pradesh" },
  { name: "Kanpur Airport", slug: "kanpur-airport", city: "Kanpur", state: "Uttar Pradesh" },
  { name: "Jalandhar Airport", slug: "jalandhar-airport", city: "Jalandhar", state: "Punjab" },
  { name: "Patiala Airport", slug: "patiala-airport", city: "Patiala", state: "Punjab" },
  { name: "Kota Airport", slug: "kota-airport", city: "Kota", state: "Rajasthan" },
  { name: "Pilibhit Airport", slug: "pilibhit-airport", city: "Pilibhit", state: "Uttar Pradesh" },
  { name: "Jaisalmer Airport", slug: "jaisalmer-airport", city: "Jaisalmer", state: "Rajasthan" },
  { name: "Mumbai Airport", slug: "mumbai-airport", city: "Mumbai", state: "Maharashtra" },
  { name: "Nagpur Airport", slug: "nagpur-airport", city: "Nagpur", state: "Maharashtra" },
  { name: "Rajkot Airport", slug: "rajkot-airport", city: "Rajkot", state: "Gujarat" },
  { name: "Bhuj Airport", slug: "bhuj-airport", city: "Bhuj", state: "Gujarat" },
  { name: "Bhopal Airport", slug: "bhopal-airport", city: "Bhopal", state: "Madhya Pradesh" },
  { name: "Nagda Airport", slug: "nagda-airport", city: "Nagda", state: "Madhya Pradesh" },
  { name: "Chennai Airport", slug: "chennai-airport", city: "Chennai", state: "Tamil Nadu" },
  { name: "Coimbatore Airport", slug: "coimbatore-airport", city: "Coimbatore", state: "Tamil Nadu" },
  { name: "Tirupati Airport", slug: "tirupati-airport", city: "Tirupati", state: "Andhra Pradesh" },
  { name: "Tiruchirappalli Airport", slug: "tiruchirappalli-airport", city: "Tiruchirappalli", state: "Tamil Nadu" },
  { name: "Renigunta Airport", slug: "renigunta-airport", city: "Renigunta", state: "Andhra Pradesh" },
  { name: "Patna Airport", slug: "patna-airport", city: "Patna", state: "Bihar" },
  { name: "North Dumdum Airport", slug: "north-dumdum-airport", city: "North Dumdum", state: "West Bengal" },
  { name: "Dhanbad Airport", slug: "dhanbad-airport", city: "Dhanbad", state: "Jharkhand" },
  { name: "Bagdogra Airport", slug: "bagdogra-airport", city: "Bagdogra", state: "West Bengal" },
  { name: "Kochi Airport", slug: "kochi-airport", city: "Kochi", state: "Kerala" },
];

const seedAirports = async () => {
  try {
    await connectDB();
    await Airport.deleteMany();
    await Airport.insertMany(airports);
    console.log("✅ Airports seeded successfully!");
  } catch (err) {
    console.error("❌ Error seeding airports:", err);
  } finally {
    process.exit();
  }
};


seedAirports();
