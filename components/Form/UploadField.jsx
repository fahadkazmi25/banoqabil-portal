"use client";
import React from "react";
import { toast } from "react-hot-toast"; // or your toast library

const UploadField = ({
  id = "fileInput",
  label,
  subLabel,
  error,
  accept = ".jpg,.png,.pdf",
  onChange,
  value, // ✅ Pass the current file from parent
  onRemove, // ✅ Function to handle file removal
}) => {
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    
    if (!file) return;

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      toast.error("File size should not exceed 2MB");
      e.target.value = ""; // Clear the input
      return;
    }

    // If validation passes, call the parent's onChange
    if (onChange) {
      onChange(e);
    }

    // ✅ Show success toast
    toast.success("File uploaded successfully");
  };

  const handleRemove = () => {
    if (onRemove) {
      onRemove();
    }
    
    // ✅ Show success toast for removal
    // toast.success("File removed successfully");
  };

  const isFileUploaded = !!value; // Check if file exists

  return (
    <div
      className="w-full rounded-lg px-3 sm:px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-0"
      style={{ backgroundColor: "#EAF4F366" }}
    >
      {/* Left Section */}
      <div className="flex flex-col gap-1 sm:gap-2">
        <p className="text-gray-800 text-sm font-medium">{label}</p>

        {subLabel && <p className="text-gray-500 text-xs italic">{subLabel}</p>}

        {error && <p className="text-red-500 text-xs italic">{error}</p>}

        {/* File Preview */}
        {/* {isFileUploaded && (
          <div className="flex items-center gap-2 mt-2">
            <p className="text-gray-700 text-xs">
              {value?.name || "File uploaded"}
            </p>
            <button
              type="button"
              onClick={handleRemove}
              className="text-red-500 text-xs hover:underline"
            >
              Remove
            </button>
          </div>
        )} */}
      </div>

      {/* Right Section */}
      <label
        htmlFor={isFileUploaded ? undefined : id} // ✅ Disable label when file exists
        className={`flex items-center justify-center gap-2 px-3 sm:px-4 py-2 border-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 ${
          isFileUploaded
            ? "opacity-50 cursor-not-allowed"
            : "cursor-pointer hover:scale-[1.02]"
        }`}
        style={{ borderColor: "#2D8E84", color: "#2D8E84" }}
      >
        <img src="/cloud-add.svg" alt="upload" className="h-6 w-6" />
        <span>Upload File</span>

        <input
          id={id}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleFileChange}
          disabled={isFileUploaded} // ✅ Disable input when file exists
        />
      </label>
    </div>
  );
};

export default UploadField;