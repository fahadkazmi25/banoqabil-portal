// components/UploadField.jsx
"use client"
import React from "react"

const UploadField = ({ 
  id = "fileInput", 
  label, 
  subLabel, 
  error, 
  accept = ".jpg,.png,.pdf", 
  onChange 
}) => {
  return (
    <div
      className="w-full rounded-lg px-4 py-3 flex items-center text-nowrap justify-between"
      style={{ backgroundColor: "#EAF4F366" }}
    >
      <div className="flex flex-col gap-2">
        <p className="text-gray-800 text-xs md:text-sm font-medium">{label}</p>
        {subLabel && (
          <p className="text-gray-500 text-xs italic">{subLabel}</p>
        )}
        {error && (
          <p className="text-red-500 text-xs italic">{error}</p>
        )}
      </div>

      <label
        htmlFor={id}
        className="flex items-center gap-2 px-4 py-2 border-2 rounded-lg cursor-pointer text-sm font-medium"
        style={{ borderColor: "#2D8E84", color: "#2D8E84" }}
      >
        <img src="/cloud-add.svg" alt="upload" className="w-6 h-6" />
        Upload File
        <input
          id={id}
          type="file"
          accept={accept}
          className="hidden"
          onChange={onChange}
        />
      </label>
    </div>
  )
}

export default UploadField
