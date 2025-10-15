import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function AddressSection({ formData, errors, updateField ,provinces,
  districts,
  tehsils,}) {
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
            { value: "", label: "Select Province" },
            ...provinces.map((p) => ({
              value: p.gen_province_state_id,
              label: p.province_state_name,
            })),
          ]}
          error={errors.province}
        />
        <FormField
          label="District"
          type="select"
          value={formData.district}
          onChange={(val) => updateField("district", val)}
          required
          options={[
            { value: "", label: "Select District" },
            ...districts.map((d) => ({
              value: d.gen_district_id,
              label: d.district_name,
            })),
          ]}
          error={errors.district}
        />
        <FormField
          label="Tehsil"
          type="select"
          value={formData.tehsil}
          onChange={(val) => updateField("tehsil", val)}
          required
          options={[
            { value: "", label: "Select Tehsil" },
            ...tehsils.map((t) => ({
              value: t.gen_tehsil_id,
              label: t.tehsil_name,
            })),
          ]}
          error={errors.tehsil}
        />
        <FormField
          label="City/Village/Town"
          type="text"
          maxLength={50}
          value={formData.cityVillageTown}
          onChange={(val) => updateField("cityVillageTown", val)}
          placeholder="Enter Address"
          error={errors.cityVillageTown}
          required
        />
        <FormField
          label="Street No. / House No. / Plot No."
          type="text"
          maxLength={50}
          error={errors.streetNo}
          value={formData.streetNo}
          onChange={(val) => updateField("streetNo", val)}
          placeholder="Enter Address"
        />
      </div>
    </CollapsibleSection>
  )
}
