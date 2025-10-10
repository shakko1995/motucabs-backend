import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import OneWayRoute from './models/OneWayRoute.js';
import slugify from 'slugify';

dotenv.config();
connectDB();


const routes = [
  // FROM Ahmedabad
  { fromCity: 'Ahmedabad', toCity: 'Sanand' }, { fromCity: 'Ahmedabad', toCity: 'Kalol' },
  { fromCity: 'Ahmedabad', toCity: 'Kheda' }, { fromCity: 'Ahmedabad', toCity: 'Gandhinagar' },
  { fromCity: 'Ahmedabad', toCity: 'Pansar' }, { fromCity: 'Ahmedabad', toCity: 'Bopal' },
  { fromCity: 'Ahmedabad', toCity: 'Bavla' }, { fromCity: 'Ahmedabad', toCity: 'Chharodi' },
  { fromCity: 'Ahmedabad', toCity: 'Nadiad' }, { fromCity: 'Ahmedabad', toCity: 'Anand' },
  { fromCity: 'Ahmedabad', toCity: 'Dholka' }, { fromCity: 'Ahmedabad', toCity: 'Vadodara' },
  { fromCity: 'Ahmedabad', toCity: 'Mahudi' }, { fromCity: 'Ahmedabad', toCity: 'Kadi' },
  { fromCity: 'Ahmedabad', toCity: 'Vasad' }, { fromCity: 'Ahmedabad', toCity: 'Vallabh Vidyanagar' },
  { fromCity: 'Ahmedabad', toCity: 'Mehsana' }, { fromCity: 'Ahmedabad', toCity: 'Sabarkantha' },
  { fromCity: 'Ahmedabad', toCity: 'Visnagar' }, { fromCity: 'Ahmedabad', toCity: 'Petlad' },
  { fromCity: 'Ahmedabad', toCity: 'Viramgam' }, { fromCity: 'Ahmedabad', toCity: 'Becharaji' },
  { fromCity: 'Ahmedabad', toCity: 'Unjha' }, { fromCity: 'Ahmedabad', toCity: 'Himmatnagar' },
  { fromCity: 'Ahmedabad', toCity: 'Dhansura' }, { fromCity: 'Ahmedabad', toCity: 'Mansa' },
  { fromCity: 'Ahmedabad', toCity: 'Umreth' }, { fromCity: 'Ahmedabad', toCity: 'Idar' },
  { fromCity: 'Ahmedabad', toCity: 'Khambhat' }, { fromCity: 'Ahmedabad', toCity: 'Dakor' },
  { fromCity: 'Ahmedabad', toCity: 'Modasa' }, { fromCity: 'Ahmedabad', toCity: 'Waghodia' },
  { fromCity: 'Ahmedabad', toCity: 'Surendranagar' }, { fromCity: 'Ahmedabad', toCity: 'Bharuch' },
  { fromCity: 'Ahmedabad', toCity: 'Dholera' }, { fromCity: 'Ahmedabad', toCity: 'Delmal' },
  { fromCity: 'Ahmedabad', toCity: 'Sarangpur' }, { fromCity: 'Ahmedabad', toCity: 'Borsad' },
  { fromCity: 'Ahmedabad', toCity: 'Halol' }, { fromCity: 'Ahmedabad', toCity: 'Palanpur' },
  { fromCity: 'Ahmedabad', toCity: 'Shankheshwar' }, { fromCity: 'Ahmedabad', toCity: 'Rajkot' },
  { fromCity: 'Ahmedabad', toCity: 'Patan' }, { fromCity: 'Ahmedabad', toCity: 'Bhavnagar' },
  { fromCity: 'Ahmedabad', toCity: 'Polo Forest' }, { fromCity: 'Ahmedabad', toCity: 'Botad' },
  { fromCity: 'Ahmedabad', toCity: 'Godhra' }, { fromCity: 'Ahmedabad', toCity: 'Deesa' },
  { fromCity: 'Ahmedabad', toCity: 'Ambaji' }, { fromCity: 'Ahmedabad', toCity: 'Rajpipla' },
  { fromCity: 'Ahmedabad', toCity: 'Shihor' }, { fromCity: 'Ahmedabad', toCity: 'Dungarpur' },
  { fromCity: 'Ahmedabad', toCity: 'Dahod' }, { fromCity: 'Ahmedabad', toCity: 'Santrampur' },
  { fromCity: 'Ahmedabad', toCity: 'Jasdan' }, { fromCity: 'Ahmedabad', toCity: 'Ankleshwar' },
  { fromCity: 'Ahmedabad', toCity: 'Mount Abu' }, { fromCity: 'Ahmedabad', toCity: 'Udaipur' },
  { fromCity: 'Ahmedabad', toCity: 'Surat' }, { fromCity: 'Ahmedabad', toCity: 'Morbi' },
  { fromCity: 'Ahmedabad', toCity: 'Abu Road' }, { fromCity: 'Ahmedabad', toCity: 'Palitana' },
  { fromCity: 'Ahmedabad', toCity: 'Tharad' }, { fromCity: 'Ahmedabad', toCity: 'Eklingji' },
  { fromCity: 'Ahmedabad', toCity: 'Kevadia' }, { fromCity: 'Ahmedabad', toCity: 'Jamnagar' },
  { fromCity: 'Ahmedabad', toCity: 'Amreli' }, { fromCity: 'Ahmedabad', toCity: 'Gandhidham' },
  { fromCity: 'Ahmedabad', toCity: 'Galiakot' }, { fromCity: 'Ahmedabad', toCity: 'Bhachau' },
  { fromCity: 'Ahmedabad', toCity: 'Gondal' }, { fromCity: 'Ahmedabad', toCity: 'Jalor' },
  { fromCity: 'Ahmedabad', toCity: 'Anjar' }, { fromCity: 'Ahmedabad', toCity: 'Sagwara' },
  { fromCity: 'Ahmedabad', toCity: 'Mahuva' }, { fromCity: 'Ahmedabad', toCity: 'Bhuj' },
  { fromCity: 'Ahmedabad', toCity: 'Nathdwara' }, { fromCity: 'Ahmedabad', toCity: 'Navsari' },
  { fromCity: 'Ahmedabad', toCity: 'Dahej' }, { fromCity: 'Ahmedabad', toCity: 'Sanchore' },
  { fromCity: 'Ahmedabad', toCity: 'Pindwara' }, { fromCity: 'Ahmedabad', toCity: 'Bhinmal' },
  { fromCity: 'Ahmedabad', toCity: 'Mundra' }, { fromCity: 'Ahmedabad', toCity: 'Sirohi' },
  { fromCity: 'Ahmedabad', toCity: 'Sikka' }, { fromCity: 'Ahmedabad', toCity: 'Junagadh' },
  { fromCity: 'Ahmedabad', toCity: 'Banswara' }, { fromCity: 'Ahmedabad', toCity: 'Valsad' },
  { fromCity: 'Ahmedabad', toCity: 'Kandla' }, { fromCity: 'Ahmedabad', toCity: 'Dholavira' },
  { fromCity: 'Ahmedabad', toCity: 'Ujjain' }, { fromCity: 'Ahmedabad', toCity: 'Keshod' },
  { fromCity: 'Ahmedabad', toCity: 'Vapi' }, { fromCity: 'Ahmedabad', toCity: 'Sasan Gir' },
  { fromCity: 'Ahmedabad', toCity: 'Kumbhalgarh' }, { fromCity: 'Ahmedabad', toCity: 'Somnath' },
  { fromCity: 'Ahmedabad', toCity: 'Dwarka' }, { fromCity: 'Ahmedabad', toCity: 'Rajsamand' },
  { fromCity: 'Ahmedabad', toCity: 'Khambhalia' }, { fromCity: 'Ahmedabad', toCity: 'Dhordo' },
  { fromCity: 'Ahmedabad', toCity: 'Porbandar' }, { fromCity: 'Ahmedabad', toCity: 'Navi Mumbai' },
  { fromCity: 'Ahmedabad', toCity: 'Indore' }, { fromCity: 'Ahmedabad', toCity: 'Diu' },
  { fromCity: 'Ahmedabad', toCity: 'Barmer' }, { fromCity: 'Ahmedabad', toCity: 'Balotra' },
  { fromCity: 'Ahmedabad', toCity: 'Mumbai' }, { fromCity: 'Ahmedabad', toCity: 'Bhilwara' },
  { fromCity: 'Ahmedabad', toCity: 'Jodhpur' }, { fromCity: 'Ahmedabad', toCity: 'Vasai' },
  { fromCity: 'Ahmedabad', toCity: 'Vasai-Virar' }, { fromCity: 'Ahmedabad', toCity: 'Nashik' },
  { fromCity: 'Ahmedabad', toCity: 'Bhiwandi' }, { fromCity: 'Ahmedabad', toCity: 'Daman' },
  { fromCity: 'Ahmedabad', toCity: 'Mandsaur' }, { fromCity: 'Ahmedabad', toCity: 'Ajmer' },
  { fromCity: 'Ahmedabad', toCity: 'Shirdi' }, { fromCity: 'Ahmedabad', toCity: 'Panvel' },
  { fromCity: 'Ahmedabad', toCity: 'Jaisalmer' }, { fromCity: 'Ahmedabad', toCity: 'Kota' },
  { fromCity: 'Ahmedabad', toCity: 'Ratlam' }, { fromCity: 'Ahmedabad', toCity: 'Hadapsar-Alias' },
  { fromCity: 'Ahmedabad', toCity: 'Pune' }, { fromCity: 'Ahmedabad', toCity: 'Aurangabad' },
  { fromCity: 'Ahmedabad', toCity: 'Jaipur' }, { fromCity: 'Ahmedabad', toCity: 'Gurgaon' },
  { fromCity: 'Ahmedabad', toCity: 'Delhi' }, { fromCity: 'Ahmedabad', toCity: 'Allahabad' },
  { fromCity: 'Ahmedabad', toCity: 'Bangalore' },

  // TO Ahmedabad
  { fromCity: 'Sanand', toCity: 'Ahmedabad' }, { fromCity: 'Kalol', toCity: 'Ahmedabad' },
  { fromCity: 'Kheda', toCity: 'Ahmedabad' }, { fromCity: 'Gandhinagar', toCity: 'Ahmedabad' },
  { fromCity: 'Pansar', toCity: 'Ahmedabad' }, { fromCity: 'Bopal', toCity: 'Ahmedabad' },
  { fromCity: 'Bavla', toCity: 'Ahmedabad' }, { fromCity: 'Chharodi', toCity: 'Ahmedabad' },
  { fromCity: 'Nadiad', toCity: 'Ahmedabad' }, { fromCity: 'Anand', toCity: 'Ahmedabad' },
  // ... and so on for all other routes
];

// Automatically generate slugs for the data
const routesToSeed = routes.map(route => ({
    ...route,
    slug: slugify(`${route.fromCity} to ${route.toCity}`, { lower: true, strict: true })
}));

const importData = async () => {
  try {
    await OneWayRoute.deleteMany();
    await OneWayRoute.insertMany(routesToSeed);
    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error importing data: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await OneWayRoute.deleteMany();
    console.log('✅ Data Destroyed Successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error destroying data: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}