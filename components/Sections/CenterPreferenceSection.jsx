

import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function CenterPreferencesSection({ formData, errors, updateField }) {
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
                  { value: "city1", label: "City 1" },
                  { value: "city2", label: "City 2" }
                ]}
              />
              <FormField
                label="Preferred Training Center / Campus"
                type="select"
                value={formData.preferredTrainingCenter}
                onChange={(val) => updateField("preferredTrainingCenter", val)}
                required
                error={errors.preferredTrainingCenter}
                options={[
                  { value: "center1", label: "Center 1" },
                  { value: "center2", label: "Center 2" }
                ]}
              />
            </div>
          </CollapsibleSection>
  )}