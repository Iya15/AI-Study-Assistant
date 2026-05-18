const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key:    process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure:     true,
});

/**
 * Upload a file buffer or local path to Cloudinary.
 * @param {string} fileSource - data URI, local path, or remote URL
 * @param {string} folder     - Cloudinary folder (e.g. 'pdfs', 'avatars')
 */
async function uploadFile(fileSource, folder = 'uploads') {
  const result = await cloudinary.uploader.upload(fileSource, { folder });
  return { url: result.secure_url, publicId: result.public_id };
}

/**
 * Delete a file from Cloudinary by its public ID.
 */
async function deleteFile(publicId) {
  return cloudinary.uploader.destroy(publicId);
}

module.exports = { uploadFile, deleteFile };
