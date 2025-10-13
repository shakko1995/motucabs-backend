import TempoTravellerRoute from "../models/TempoTravellerRoute.js";
import slugify from "slugify";
import xlsx from "xlsx";

// Helper to generate slug
const generateSlug = (from, to) => slugify(`${from}-to-${to}`, { lower:true, strict:true });

// --- Excel upload ---
export const uploadTempoTravellerRoutesFromSheet = async (req,res) => {
  if(!req.file) return res.status(400).json({ message:"No Excel file uploaded." });

  try {
    const workbook = xlsx.read(req.file.buffer, { type:'buffer' });
    const sheetName = workbook.SheetNames[0];
    const jsonData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);
    if(jsonData.length===0) return res.status(400).json({ message:"Excel sheet is empty or invalid." });

    const routesToSeed = jsonData.map(row=>{
      if(!row.fromCity || !row.toCity) return null;
      return {
        fromCity: String(row.fromCity).trim(),
        toCity: String(row.toCity).trim(),
        slug: generateSlug(String(row.fromCity).trim(), String(row.toCity).trim()),
        distance: row.distance || 0,
        duration: row.duration || 'N/A',
        description: row.description || '',
        fares: [],
        faqs: [],
        sections: [],
      }
    }).filter(Boolean);

    await TempoTravellerRoute.deleteMany({});
    await TempoTravellerRoute.insertMany(routesToSeed);

    res.status(201).json({ message:`${routesToSeed.length} tempo traveller routes imported successfully.` });

  } catch(error){
    if(error.code===11000){
      return res.status(409).json({ message:"Duplicate routes in Excel file.", error:error.message });
    }
    res.status(500).json({ message:"Failed to process Excel file.", error:error.message });
  }
};

// --- CRUD ---
export const getAllTempoTravellerRoutes = async (req,res)=>{
  try{
    const routes = await TempoTravellerRoute.find().sort({ fromCity:1, toCity:1 });
    res.status(200).json(routes);
  }catch(error){
    res.status(500).json({ message:"Failed to fetch routes", error:error.message });
  }
};

export const getTempoTravellerRouteBySlug = async (req,res)=>{
  try{
    const route = await TempoTravellerRoute.findOne({ slug:req.params.slug });
    if(!route) return res.status(404).json({ message:"Route not found" });
    res.status(200).json(route);
  }catch(error){
    res.status(500).json({ message:"Failed to fetch route", error:error.message });
  }
};

export const createTempoTravellerRoute = async (req,res)=>{
  try{
    const { fromCity,toCity,distance,duration,description,fares,faqs,sections } = req.body;
    if(!fromCity || !toCity) return res.status(400).json({ message:"From and To cities required" });

    const slug = generateSlug(fromCity,toCity);
    const existing = await TempoTravellerRoute.findOne({ slug });
    if(existing) return res.status(409).json({ message:"This route already exists" });

    const newRoute = await TempoTravellerRoute.create({
      fromCity, toCity, slug, distance, duration, description,
      fares: fares?JSON.parse(fares):[],
      faqs: faqs?JSON.parse(faqs):[],
      sections: sections?JSON.parse(sections):[]
    });

    res.status(201).json(newRoute);
  }catch(error){
    res.status(500).json({ message:"Failed to create route", error:error.message });
  }
};

export const updateTempoTravellerRoute = async (req,res)=>{
  try{
    const { fromCity,toCity,distance,duration,description,fares,faqs,sections } = req.body;

    const updateData = {
      distance,
      duration,
      description,
      fares: fares?JSON.parse(fares):undefined,
      faqs: faqs?JSON.parse(faqs):undefined,
      sections: sections?JSON.parse(sections):undefined
    };

    if(fromCity && toCity){
      updateData.fromCity = fromCity;
      updateData.toCity = toCity;
      updateData.slug = generateSlug(fromCity,toCity);
    }

    Object.keys(updateData).forEach(key=>updateData[key]===undefined && delete updateData[key]);

    const updated = await TempoTravellerRoute.findByIdAndUpdate(req.params.id, updateData, { new:true, runValidators:true });
    if(!updated) return res.status(404).json({ message:"Route not found" });

    res.status(200).json(updated);
  }catch(error){
    res.status(500).json({ message:"Failed to update route", error:error.message });
  }
};

export const deleteTempoTravellerRoute = async (req,res)=>{
  try{
    const deleted = await TempoTravellerRoute.findByIdAndDelete(req.params.id);
    if(!deleted) return res.status(404).json({ message:"Route not found" });
    res.status(200).json({ message:"Route deleted successfully" });
  }catch(error){
    res.status(500).json({ message:"Failed to delete route", error:error.message });
  }
};

// --- Grouped (for sitemap)
export const getGroupedTempoTravellerRoutes = async (req,res,next)=>{
  try{
    const grouped = await TempoTravellerRoute.aggregate([
      { $group:{ _id:'$fromCity', routes:{ $push:{ toCity:'$toCity', slug:'$slug' } } } },
      { $sort:{ _id:1 } }
    ]);
    res.status(200).json(grouped);
  }catch(error){ next(error); }
};
