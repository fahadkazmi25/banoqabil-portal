"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Upload } from "lucide-react"
export default function CollapsibleSection({ title, subtitle, children, defaultOpen = true }) {
    const [isOpen, setIsOpen] = useState(defaultOpen)
    
    return (
        <div className="border-b border-gray-200">
        <button
          // onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between py-4 text-left "
                    //  hover:bg-[#33BAAD]/10 transition-colors" // ✅ Hover now greenish tint
        >
          <div>
            {/* ✅ Keep gray text */}
            <h3 className="text-base font-semibold text-gray-800">{title}</h3>
            <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
          </div>
  
          {/* ✅ Icons use brand green */}
          {/* {isOpen ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )} */}
        </button>
        {isOpen && <div className="transition-all duration-300 ease-in-out  pb-6 mt-4">{children}</div>}
      </div>
    )
  }
  