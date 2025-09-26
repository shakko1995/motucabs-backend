import multer from "multer";

const storage = multer.memoryStorage(); // memory storage for cloud upload
const upload = multer({ storage });

export default upload;
