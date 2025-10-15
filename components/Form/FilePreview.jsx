"use client"
import React, { useEffect, useMemo } from "react";
import Image from "next/image";

export default function FilePreview({ file, onRemove }) {
  // ✅ Generate a local URL for preview (for images)
  const previewUrl = useMemo(() => {
    if (file instanceof File && file.type.includes("image/")) {
      return URL.createObjectURL(file);
    }
    return null;
  }, [file]);

  // ✅ Cleanup object URL to avoid memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  // ✅ Guard clause: no file, no preview
  if (!(file instanceof File)) return null;
// console.log(previewUrl,"previewurl")
  return (
    <div className="mt-4 space-y-2 w-full">
      <div
        key={file.name}
        className="flex items-center justify-between p-3 border border-gray-100 shadow-sm bg-gray-50 rounded-md relative"
      >
        {/* Left section: icon + file info */}
        <div className="flex items-center space-x-3">
          <Image
            src={"/pdf.svg"}
            alt="File preview"
            width={32}
            height={32}
            className="rounded-md object-cover"
          />
          <div>
            <p className="text-sm font-medium text-gray-900">{file.name.slice(0,15)}...</p>
            <p className="text-xs text-gray-500">
              {(file.size / 1024).toFixed(1)} KB •{" "}
              {file.uploading ? "Uploading..." : "Uploaded"}
            </p>
          </div>
        </div>

        {/* Remove button */}
        <button
          type="button"
          onClick={onRemove}
          className="w-6 h-6 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors duration-200"
          title="Remove file"
        >
          <svg
            className="w-4 h-4 text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Progress bar (optional) */}
        {file.uploading && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 rounded-b-md overflow-hidden">
            <div
              className="h-full bg-[#0862AC] transition-all duration-300 ease-out"
              style={{ width: `${file.uploadProgress || 0}%` }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
