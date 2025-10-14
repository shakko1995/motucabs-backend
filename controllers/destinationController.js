import Destination from '../models/destinationModel.js';
import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

// A helper function to convert buffer to Data URI
const bufferToDataURI = (buffer, mimeType) => {
  const b64 = Buffer.from(buffer).toString('base64');
  return `data:${mimeType};base64,${b64}`;
};

// CREATE DESTINATION (Updated)
export const createDestination = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ status: 'fail', message: 'Image is required.' });
  }

  try {
    const fileURI = bufferToDataURI(req.file.buffer, req.file.mimetype);
    const result = await cloudinary.uploader.upload(fileURI, {
      folder: 'destinations',
    });

    // 1. Link ko body se extract karein
    const { heading, description, link } = req.body;

    // 2. Database mein naya destination (link ke saath) create karein
    const newDestination = await Destination.create({
      heading,
      description,
      link, // Naya link yahan add karein
      image: {
        public_id: result.public_id,
        url: result.secure_url,
      },
    });

    res.status(201).json({ status: 'success', data: { destination: newDestination } });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};


// GET ALL DESTINATIONS
export const getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find().sort({ createdAt: -1 });
    res.status(200).json({
      status: 'success',
      results: destinations.length,
      data: { destinations },
    });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};

// GET SINGLE DESTINATION
export const getDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ status: 'fail', message: 'Destination not found' });
    }

    res.status(200).json({ status: 'success', data: { destination } });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};
// UPDATE DESTINATION (Updated)
export const updateDestination = async (req, res) => {
    try {
        const destination = await Destination.findById(req.params.id);
        if (!destination) {
            return res.status(404).json({ status: 'fail', message: 'Destination not found' });
        }

        // 1. Data mein heading, description ke saath link bhi aa jayega
        const data = { ...req.body };

        if (req.file) {
            await cloudinary.uploader.destroy(destination.image.public_id);
            const fileURI = bufferToDataURI(req.file.buffer, req.file.mimetype);
            const result = await cloudinary.uploader.upload(fileURI, {
                folder: 'destinations',
            });
            
            data.image = {
                public_id: result.public_id,
                url: result.secure_url,
            };
        }

        const updatedDestination = await Destination.findByIdAndUpdate(req.params.id, data, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({ status: 'success', data: { destination: updatedDestination } });
    } catch (err) {
        res.status(500).json({ status: 'fail', message: err.message });
    }
};
// DELETE DESTINATION
export const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    if (!destination) {
      return res.status(404).json({ status: 'fail', message: 'Destination not found' });
    }

    // Delete image from Cloudinary if exists
    if (destination.image?.public_id) {
      await cloudinary.uploader.destroy(destination.image.public_id);
    }

    await Destination.findByIdAndDelete(req.params.id);

    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(500).json({ status: 'fail', message: err.message });
  }
};
