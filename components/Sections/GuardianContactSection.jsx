"use client"
import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function GuardianContactSection({ formData, updateField, errors }) {
  return (
    <CollapsibleSection
      title="Guardian Contact Information"
      subtitle="Enter your guardian contact information here"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Father/Guardian Full Name"
          type="text"
          value={formData.fatherGuardianName}
          onChange={(val) => updateField("fatherGuardianName", val)}
          placeholder="Enter Name"
          alphabeticOnly
          maxLength={50}
          required
          // error={errors.fatherGuardianName}
        />
        <FormField
          label="Father/Guardian's Phone Number"
          type="text"
          value={formData.fatherGuardianPhone}
          onChange={(val) => updateField("fatherGuardianPhone", val)}
          placeholder="03xxxxxxxxxx"
          numericOnly
          maxLength={20}
          required
          // error={errors.fatherGuardianPhone}
        />
      </div>
    </CollapsibleSection>
  )
}
