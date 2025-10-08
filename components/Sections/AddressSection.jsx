import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function AddressSection({ formData, errors, updateField }) {
  return (
    <CollapsibleSection title="Current Address" subtitle="Enter your address info here">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Province"
          type="select"
          value={formData.province}
          onChange={(val) => updateField("province", val)}
          required
          options={[
            { value: "punjab", label: "Punjab" },
            { value: "sindh", label: "Sindh" },
            { value: "kpk", label: "KPK" },
            { value: "balochistan", label: "Balochistan" }
          ]}
          // error={errors.province}
        />
        <FormField
          label="District"
          type="select"
          value={formData.district}
          onChange={(val) => updateField("district", val)}
          required
          options={[
            { value: "district1", label: "District 1" },
            { value: "district2", label: "District 2" }
          ]}
          // error={errors.district}
        />
        <FormField
          label="Tehsil"
          type="select"
          value={formData.tehsil}
          onChange={(val) => updateField("tehsil", val)}
          required
          options={[
            { value: "tehsil1", label: "Tehsil 1" },
            { value: "tehsil2", label: "Tehsil 2" }
          ]}
          // error={errors.tehsil}
        />
        <FormField
          label="City/Village/Town"
          type="text"
          value={formData.cityVillageTown}
          onChange={(val) => updateField("cityVillageTown", val)}
          placeholder="Enter Address"
          required
        />
        <FormField
          label="Street No. / House No. / Plot No."
          type="text"
          value={formData.streetNo}
          onChange={(val) => updateField("streetNo", val)}
          placeholder="Enter Address"
        />
      </div>
    </CollapsibleSection>
  )
}
