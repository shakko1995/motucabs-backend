import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema({
  heading: {
    type: String,
    required: [true, 'Heading is required.'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required.'],
    trim: true,
  },
  
  link: {
    type: String,
    required: [true, 'Redirect link is required.'],
    trim: true,
  },
  image: {
    public_id: { type: String, required: true },
    url: { type: String, required: true },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Destination = mongoose.model('Destination', destinationSchema);

export default Destination;