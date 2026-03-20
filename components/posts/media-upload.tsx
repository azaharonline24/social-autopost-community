"use client";

import { useState, useRef } from "react";

interface MediaUploadProps {
  onUpload: (urls: string[]) => void;
  maxFiles?: number;
}

export default function MediaUpload({ onUpload, maxFiles = 4 }: MediaUploadProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files || []);
    const limited = selected.slice(0, maxFiles);
    setFiles(limited);

    // Generate previews
    const urls = limited.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
  }

  async function upload() {
    if (files.length === 0) return;
    setUploading(true);

    try {
      // Upload to Supabase storage or your preferred storage
      // For now, convert to base64 data URLs (MVP)
      const urls = await Promise.all(
        files.map(
          (file) =>
            new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.readAsDataURL(file);
            })
        )
      );
      onUpload(urls);
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  }

  function removeFile(index: number) {
    const newFiles = files.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setFiles(newFiles);
    setPreviews(newPreviews);
    URL.revokeObjectURL(previews[index]);
  }

  return (
    <div>
      <label className="block text-sm font-medium mb-2">
        📎 Media (optional)
      </label>

      <input
        ref={fileRef}
        type="file"
        accept="image/*,video/*"
        multiple
        onChange={handleFiles}
        className="hidden"
      />

      {previews.length > 0 ? (
        <div className="mb-3">
          <div className="grid grid-cols-4 gap-2 mb-2">
            {previews.map((url, i) => (
              <div key={i} className="relative group">
                {files[i]?.type.startsWith("video") ? (
                  <video
                    src={url}
                    className="w-full h-24 object-cover rounded-lg border"
                    muted
                  />
                ) : (
                  <img
                    src={url}
                    alt={`Upload ${i + 1}`}
                    className="w-full h-24 object-cover rounded-lg border"
                  />
                )}
                <button
                  onClick={() => removeFile(i)}
                  className="absolute top-1 right-1 bg-red-500 text-white w-5 h-5 rounded-full text-xs opacity-0 group-hover:opacity-100 transition"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <button
            onClick={upload}
            disabled={uploading}
            className="text-sm text-blue-600 hover:underline"
          >
            {uploading ? "Uploading..." : "✓ Ready"}
          </button>
        </div>
      ) : (
        <button
          onClick={() => fileRef.current?.click()}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition"
        >
          <div className="text-2xl mb-1">📸</div>
          <p className="text-sm text-gray-500">
            Click to upload images or videos
          </p>
          <p className="text-xs text-gray-400">
            Max {maxFiles} files • JPG, PNG, MP4
          </p>
        </button>
      )}
    </div>
  );
}
