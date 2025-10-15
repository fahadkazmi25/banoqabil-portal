"use client"
import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function PersonalInfoSection({ formData, updateField, errors }) {
  return (
    <CollapsibleSection
      title="Personal Info"
      subtitle="Enter your personal info here"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Full Name"
          type="text"
          alphabeticOnly
          value={formData.fullName}
          onChange={(val) => updateField("fullName", val)}
          placeholder="Enter Name"
          required
          error={errors.fullName}
        />
        <FormField
          label="Gender"
          type="select"
          value={formData.gender}
          onChange={(val) => updateField("gender", val)}
          required
          options={[
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
            { value: "other", label: "Other" }
          ]}
          error={errors.gender}
        />
        <FormField
          label="Date Of Birth"
          type="date"
          value={formData.dateOfBirth}
          onChange={(val) => updateField("dateOfBirth", val)}
          required
          error={errors.dateOfBirth}
        />
      </div>
    </CollapsibleSection>
  )
}
