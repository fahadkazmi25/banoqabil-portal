

import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function CenterPreferencesSection({ formData, errors, updateField,districts,centers }) {
  // console.log(centers,"centers")
  return (
<CollapsibleSection
            title="IT Center Preferences"
            subtitle="Select your center preferences from here"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                label="Preferred Training City"
                type="select"
                value={formData.preferredTrainingCity}
                onChange={(val) => updateField("preferredTrainingCity", val)}
                required
                error={errors.preferredTrainingCity}
                options={[
                  { value: "", label: "Select City" },
                  ...districts.map((d) => ({
                    value: d.gen_district_id,
                    label: d.district_name,
                  })),
                ]}
              />
              <FormField
                label="Preferred Training Center / Campus"
                type="select"
                value={formData.preferredTrainingCenter}
                onChange={(val) => updateField("preferredTrainingCenter", val)}
                required
                error={errors.preferredTrainingCenter}
                options={centers?.map((c) => ({
                  value: c.gen_center_id,
                  label: c.center_name,
                }))}
              />
            </div>
          </CollapsibleSection>
  )}