"use client";
import React from "react";
import FilePreview from "@/components/Form/FilePreview";

const DocumentUpload = ({
  id = "fileInput",
  label,
  subLabel,
  error,
  accept = ".jpg,.png,.pdf",
  onChange,
  value = [], // Array of files
  onRemove, // Function to remove a file
  multiple = false, // Allow multiple files
}) => {
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        
        // Validate files before adding
        const validFiles = [];
        const errors = [];
        
        files.forEach(file => {
          // Check file size
          if (file.size > 5 * 1024 * 1024) {
            errors.push(`${file.name} exceeds 5MB limit`);
            return;
          }
          
          // Check file type
          const validTypes = [
            'image/jpeg',
            'image/jpg',
            'image/png',
            'image/gif',
            'image/webp',
            'image/bmp',
            'image/svg+xml',
            'application/pdf'
          ];
          
          if (!validTypes.includes(file.type)) {
            errors.push(`${file.name} is not a valid file type`);
            return;
          }
          
          validFiles.push(file);
        });
        
        // Show errors if any
        if (errors.length > 0) {
          // alert(errors.join('\n'));
        }
        
        // Add valid files
        if (validFiles.length > 0 && onChange) {
          onChange(validFiles);
        }
        
        // Reset input
        e.target.value = "";
      };

  const handleRemove = (index) => {
    if (onRemove) {
      onRemove(index);
    }
  };

  return (
    <div className="w-full">
      <div
        className="w-full rounded-lg px-3 sm:px-4 py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-0"
        style={{ backgroundColor: "#EAF4F366" }}
        data-error={!!error}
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
          <span>Upload File{multiple ? "s" : ""}</span>

          <input
            id={id}
            type="file"
            accept={accept}
            multiple={multiple}
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      </div>

      {/* File Preview Section - Using FilePreview Component */}
      {value && value.length > 0 && (
        <div className="mt-3 space-y-2">
          {value.map((file, index) => (
            <FilePreview
              key={`${file.name}-${index}`}
              file={file}
              onRemove={() => handleRemove(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;