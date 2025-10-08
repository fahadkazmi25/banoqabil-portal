"use client"
import FormField from "../Form/FormField"

export default function RoleSection({ formData, updateField, errors }) {
  return (
    <div className="mb-6 grid grid-cols-1 md:grid-cols-2 mr-4">
      <FormField
        label="Select Your Role"
        type="select"
        required
        value={formData.role}
        onChange={(val) => updateField("role", val)}
        placeholder="I am the Student"
        options={[
          { value: "student", label: "I am the Student" },
          { value: "parent", label: "I am the Parent/Guardian" },
          { value: "other", label: "Other" }
        ]}
        // error={errors.role}
      />
    </div>
  )
}
