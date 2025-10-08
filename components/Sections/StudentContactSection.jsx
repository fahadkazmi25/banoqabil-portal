"use client"
import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function StudentContactSection({ formData, updateField, errors }) {
  return (
    <CollapsibleSection
      title="Student Contact Information"
      subtitle="Enter your contact information here"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Phone Number"
          type="text"
          value={formData.phoneNumber}
          onChange={(val) => updateField("phoneNumber", val)}
          placeholder="03xxxxxxxxxx"
          numericOnly
          maxLength={11}
          required
          // error={errors.phoneNumber}
        />
        <FormField
          label="Email Address"
          type="email"
          value={formData.emailAddress}
          onChange={(val) => updateField("emailAddress", val)}
          placeholder="@gmail.com"
          required
          // error={errors.emailAddress}
        />
        <FormField
          label="Preferred Contact Method"
          type="select"
          value={formData.preferredContactMethod}
          onChange={(val) => updateField("preferredContactMethod", val)}
          required
          options={[
            { value: "mobile", label: "Mobile/WhatsApp/Email" },
            { value: "email", label: "Email Only" },
            { value: "phone", label: "Phone Only" }
          ]}
          // error={errors.preferredContactMethod}
        />
      </div>
    </CollapsibleSection>
  )
}
