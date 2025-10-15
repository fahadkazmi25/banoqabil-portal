import { ChevronDown, ChevronUp, Upload } from "lucide-react"

export default function FormField({
  label,
  type = "text",
  value,
  onChange,
  error,
  required = false,
  placeholder,
  maxLength,
  numericOnly = false,
  maxValue,
  alphabeticOnly,
  alphanumericOnly,
  options = [],
  className = "",
  ...props
}) {
  const fieldId = `field-${label.replace(/\s+/g, "-").toLowerCase()}`

  const baseInputClasses = `placeholder:text-sm placeholder-gray-500
    w-full px-3 py-2 border rounded-3xl transition-all duration-200
    focus:outline-none focus:ring-0 bg-white
    ${type === "textarea" ? "pt-4" : ""}
    ${error
      ? "border-red-500 focus:border-red-500"
      : value
        ? "border-[#298178] focus:border-[#298178]"
        : "border-[#35A297] focus:border-[#298178] hover:border-[#298178]"
    }
  `

  const renderInput = () => {
    switch (type) {
      case "select":
        return (
          <div className="relative">
            <select
              id={fieldId}
              value={value || ""}
              onChange={(e) => onChange(e.target.value)}
              className={`${baseInputClasses} ${className} ${value ? "text-black" : "text-gray-500"
                } text-sm appearance-none pr-10`}
              style={{ backgroundImage: 'none' }}
              {...props}
            >
              <option disabled hidden className="text-black" value=''>Select</option>
              {options?.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="text-sm text-black"
                >
                  {option.label}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <ChevronDown className="w-4 h-4 text-gray-400 mr-2" />
            </div>
          </div>
        )

      case "textarea":
        return (
          <textarea
            id={fieldId}
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            maxLength={100}
            className={`${baseInputClasses} ${className} min-h-[100px] resize-vertical`}
            {...props}
          />
        )

      case "date":
        return (
          <input
            id={fieldId}
            type="date"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInputClasses} ${className} border px-3 py-2 text-sm ${value ? "text-black" : "text-gray-500"
              } placeholder-gray-500 cursor-pointer`}
            {...props}
          />
        )

      default:
        return (
          <input
            id={fieldId}
            type={type}
            value={value || ""}
            onChange={(e) => {
              let val = e.target.value;
              if (numericOnly) {
                // Allow only numbers
                val = val.replace(/\D/g, "");
                if (maxLength && val.length > maxLength) {
                  val = val.slice(0, maxLength);
                }
                if (maxValue && Number(val) > maxValue) {
                  return;
                }
              } if(alphabeticOnly){
                val = val.replace(/[^A-Za-z ]/g, "");
                if (maxLength && val.length > maxLength) {
                  val = val.slice(0, maxLength);
                }
                
              }  else if (alphanumericOnly) {
                // Allow only alphanumeric characters (A-Z, 0-9) and spaces
                val = val.replace(/[^A-Za-z0-9 ]/g, "");
                if (maxLength && val.length > maxLength) {
                  val = val.slice(0, maxLength);
                }
              }  else {
                // Text case
                if (type === "text" && val.length > 50) {
                  val = val.slice(0, 50);
                }
              }
              onChange(val);
            }}
            placeholder={placeholder}
            className={`${baseInputClasses} ${className}`}
            {...props}
          />
        )
    }
  }

  return (
    <div className="flex flex-col">
      <div className="relative mb-2">
        {renderInput()}
        <label
          htmlFor={fieldId}
          className={`
          absolute left-3 bg-white text-xs font-medium transition-all duration-200 pointer-events-none
          ${error ? "text-red-500 left-3 bottom-8" : value ? "text-[#298178]" : "text-gray-600"}
          ${type === "textarea" ? "bottom-[95px]" : "bottom-8"}
        `}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      </div>
      {error && <span className="text-red-500 text-xs italic mt-1 font-medium">{error}</span>}
    </div>
  )
}
