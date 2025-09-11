// controllers/rideController.js
import Ride from "../models/Ride.js";

//  Create Airport Ride
export const createAirportRide = async (req, res) => {
  try {
    const ride = new Ride({ rideType: "airport", ...req.body });
    await ride.save();
    res.status(201).json({ success: true, data: ride });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Create Outstation Ride
export const createOutstationRide = async (req, res) => {
  try {
    const ride = new Ride({ rideType: "outstation", ...req.body });
    await ride.save();
    res.status(201).json({ success: true, data: ride });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Create Day Trip Ride
export const createDayTripRide = async (req, res) => {
  try {
    const ride = new Ride({ rideType: "daytrip", ...req.body });
    await ride.save();
    res.status(201).json({ success: true, data: ride });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get All Rides
export const getAllRides = async (req, res) => {
  try {
    const rides = await Ride.find().sort({ createdAt: -1 });
    res.json({ success: true, data: rides });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

//  Get Ride by ID
export const getRideById = async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ success: false, message: "Ride not found" });
    res.json({ success: true, data: ride });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
