import multer from "multer"
import cloudinary from "../Config/Cloudinary.js"

const storage = multer.memoryStorage();
export const upload = multer({ storage });

const uploadStream = async (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({
            resource_type: "image",
            folder: "pulesRoom"
        }, (error, result) => {
            if (error) return reject(error);
            resolve(result);
        })
        stream.end(fileBuffer);
    })
}

export const uploadImage = async (req, res, next) => {
    if (!req.file) return res.status(400).json({ message: "No file found" });
    try {
        const result = await uploadStream(req.file.buffer);
        req.image = result.secure_url;
        return next();
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}