"use client";
import React from "react";

const UploadField = ({
  id = "fileInput",
  label,
  subLabel,
  error,
  accept = ".jpg,.png,.pdf",// ✅ default empty array to prevent runtime error
  onChange,
 // ✅ function passed from parent to handle file removal
}) => {
  // inside UploadField component before render:
  
// console.log(value,"value")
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
      </div>

      {/* Right Section */}
      <label
        htmlFor={id}
        className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 border-2 rounded-lg cursor-pointer text-xs sm:text-sm font-medium transition-all duration-200 hover:scale-[1.02]"
        style={{ borderColor: "#2D8E84", color: "#2D8E84" }}
      >
        <img src="/cloud-add.svg" alt="upload" className="h-6 w-6" />
        <span>Upload File</span>

        <input
          id={id}
          type="file"
          accept={accept}
          className="hidden"
          onChange={onChange}
        />
      </label>

      {/* File Preview Section */}
 


    </div>
  );
};

export default UploadField;
