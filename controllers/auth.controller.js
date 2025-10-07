import User from "../models/user.model.js";
import Otp from "../models/otp.model.js";
import { generateOtp } from "../utils/generateOtp.js";
import { generateToken } from "../utils/jwt.js";
import { sendSMS } from "../utils/twilio.js";
import axios from 'axios';

// REGISTER USER
export const register = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body;

    const existing = await User.findOne({ phone });
    if (existing) return res.status(409).json({ message: "User already exists" });

    const user = await User.create({ name, email, phone });

    res.status(201).json({
      message: "User registered successfully",
      user: { id: user._id, name: user.name, phone: user.phone }
    });
  } catch (error) {
    next(error);
  }
};


// ===================================================================
// ✅ New Function to Send SMS via Neodove
// ===================================================================
const sendNeodoveSMS = async (phone, otpCode) => {
  try {
    const user = process.env.NEODOVE_USER;
    const password = process.env.NEODOVE_PASSWORD;
    const senderid = process.env.NEODOVE_SENDERID;
    const entityid = process.env.NEODOVE_ENTITYID;
    const tempid = process.env.NEODOVE_TEMPID;

    // The message template from your cURL command
    const message = `${otpCode} is the OTP to validate your phone number with the BroomBoom Cabs App. Please do not share the OTP with anyone, BroomBoom Cabs Thanks.`;

    // URL-encode the message
    const encodedMessage = encodeURIComponent(message);

    // Construct the final URL
    const url = `http://message.neodove.com/sendsms.jsp?user=${user}&password=${password}&senderid=${senderid}&mobiles=${phone}&sms=${encodedMessage}&tempid=${tempid}&entityid=${entityid}`;

    // Make the API call
    const response = await axios.get(url);

    console.log('Neodove SMS Response:', response.data);

    // Check if the response indicates success (you may need to adjust this based on Neodove's actual success response)
    if (response.data && !response.data.includes("error")) {
      return true; // SMS sent successfully
    } else {
      return false; // Failed to send SMS
    }
  } catch (error) {
    console.error("Failed to send SMS via Neodove:", error.message);
    return false;
  }
};


// ===================================================================
// ✅ SEND OTP (Updated to use Neodove)
// ===================================================================
export const sendOtp = async (req, res, next) => {
  try {
    let { phone } = req.body;

    // Normalize phone number to include country code if not present
    if (!phone.startsWith("+91")) {
      phone = `+91${phone}`;
    }

    const otpCode = generateOtp();

    // Create or update OTP record
    await Otp.findOneAndUpdate(
      { phone },
      { otp: otpCode, expiresAt: new Date(Date.now() + 5 * 60 * 1000) },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Use the new function to send SMS
    const smsStatus = await sendNeodoveSMS(phone, otpCode);

    if (!smsStatus) {
      return res.status(500).json({ message: "Failed to send OTP" });
    }

    res.json({ message: "OTP sent successfully" });
  } catch (error) {
    next(error);
  }
};

// ===================================================================
// ✅ VERIFY OTP (LOGIN / SIGNUP) - No changes needed here
// ===================================================================
export const verifyOtp = async (req, res, next) => {
  try {
    let { name, phone, otp } = req.body;

    if (!phone.startsWith("+")) {
      phone = `+91${phone}`;
    }

    const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

    if (!record || record.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }
    if (record.expiresAt < new Date()) {
      return res.status(400).json({ message: "OTP expired" });
    }

    let user = await User.findOne({ phone });
    if (!user) {
      if (!name) return res.status(400).json({ message: "Name is required for new users" });
      user = await User.create({ name, phone });
    }

    await Otp.deleteMany({ phone });

    const token = generateToken({ id: user._id });

    res.json({
      message: "Login successful",
      token,
      user: { id: user._id, name: user.name, email: user.email || "", phone: user.phone },
    });
  } catch (error) {
    next(error);
  }
};

// SEND OTP
// export const sendOtp = async (req, res, next) => {
//   try {
//     const { phone } = req.body;

//     const user = await User.findOne({ phone });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const otpCode = generateOtp();

//     await Otp.create({
//       phone,
//       otp: otpCode,
//       expiresAt: new Date(Date.now() + 5 * 60 * 1000)
//     });

//     const smsStatus = await sendSMS(phone, `Your OTP is ${otpCode}. It is valid for 5 minutes.`);

//     if (!smsStatus) return res.status(500).json({ message: "Failed to send OTP" });

//     res.json({ message: "OTP sent successfully" });
//   } catch (error) {
//     next(error);
//   }
// };

// // VERIFY OTP (LOGIN)
// export const verifyOtp = async (req, res, next) => {
//   try {
//     let {name, phone, otp } = req.body;

//     // Normalize phone: always store in +91XXXXXXXXXX format
//     if (!phone.startsWith("+")) {
//       phone = `+91${phone}`;
//     }

//     // Find latest OTP for this phone
//     const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

//     if (!record) {
//       return res.status(404).json({ message: "OTP not found" });
//     }

//     // Check expiry
//     if (record.expiresAt < new Date()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     // Check OTP match
//     if (record.otp !== otp) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     // Find user
//     const user = await User.findOne({ phone });
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Delete used OTP (optional but recommended)
//     await Otp.deleteMany({ phone });

//     // Generate token
//     const token = generateToken({ id: user._id });

//     res.json({
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email,
//         phone: user.phone,
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// VERIFY OTP (LOGIN / SIGNUP)
// export const verifyOtp = async (req, res, next) => {
//   try {
//     let { name, phone, otp } = req.body;

//     // Normalize phone: always store in +91XXXXXXXXXX format
//     if (!phone.startsWith("+")) {
//       phone = `+91${phone}`;
//     }

//     // Find latest OTP for this phone
//     const record = await Otp.findOne({ phone }).sort({ createdAt: -1 });

//     if (!record) {
//       return res.status(404).json({ message: "OTP not found" });
//     }

//     // Check expiry
//     if (record.expiresAt < new Date()) {
//       return res.status(400).json({ message: "OTP expired" });
//     }

//     // Check OTP match
//     if (record.otp !== otp) {
//       return res.status(400).json({ message: "Invalid OTP" });
//     }

//     // Find or create user
//     let user = await User.findOne({ phone });
//     if (!user) {
//       // If user does not exist, create new one using the name from request
//       if (!name) {
//         return res.status(400).json({ message: "Name is required for new users" });
//       }
//       user = await User.create({ name, phone });
//     }

//     // Delete used OTP (optional but recommended)
//     await Otp.deleteMany({ phone });

//     // Generate token
//     const token = generateToken({ id: user._id });

//     res.json({
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         name: user.name,
//         email: user.email || "",
//         phone: user.phone,
//       },
//     });
//   } catch (error) {
//     next(error);
//   }
// };



//Logout
export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token");
    res.json({ message: "Logout successful" });
  } catch (error) {
    next(error);
  }
}