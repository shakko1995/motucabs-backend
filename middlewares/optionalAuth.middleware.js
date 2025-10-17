import jwt from 'jsonwebtoken';
import User from '../models/user.model.js'; // Make sure to import your User model

const optionalAuth = async (req, res, next) => {
  // Check if the Authorization header exists
  const authHeader = req.headers.authorization;
  
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      // If a token exists, verify it
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Find the user and attach them to the request object
      req.user = await User.findById(decoded.id).select('-password');
    } catch (error) {
      // If the token is invalid or expired, just ignore it.
      // The request will proceed as if the user is a guest.
      console.log("Optional auth: Invalid token provided. Proceeding as guest.");
    }
  }
  
  // Always proceed to the next step, whether a user was found or not
  next(); 
};

export default optionalAuth;