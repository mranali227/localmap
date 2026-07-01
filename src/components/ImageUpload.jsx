// ImageUpload.jsx
import React, { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";

export default function ImageUpload({ onImageSelect }) {
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));
    setUploading(true);

    try {
      const storageRef = ref(storage, `places/${file.name}`);
      await uploadBytes(storageRef, file);
      const downloadURL = await getDownloadURL(storageRef);
      onImageSelect(downloadURL); // ✅ send URL to parent
    } catch (err) {
      console.error("Upload error:", err);
    }

    setUploading(false);
  };

  return (
    <div className="border rounded p-3 mb-4 bg-gray-50">
      <label className="block text-gray-700 font-semibold mb-2">
        Upload Image
      </label>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="border p-2 rounded w-full"
      />

      {uploading && <p className="text-blue-500 text-sm mt-2">Uploading...</p>}

      {preview && (
        <div className="mt-3">
          <p className="text-sm text-gray-600 mb-1">Preview:</p>
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded shadow"
          />
        </div>
      )}
    </div>
  );
}

