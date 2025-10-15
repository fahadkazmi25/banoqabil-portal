"use client"
import CollapsibleSection from "../Form/CollapsibleSection"
import FormField from "../Form/FormField"

export default function CourseSelectionSection({ formData, updateField, errors ,courses}) {
  return (
    <CollapsibleSection
      title="Course Selection"
      subtitle="Select your three preferred courses"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          label="Course 1"
          type="select"
          value={formData.course1}
          onChange={(val) => updateField("course1", val)}
          required
          options={[
            { value: "", label: "Select Course 1" },
            ...courses?.map((c) => ({
              value: c.gen_courses_id,
              label: c.course_name,
            })),
          ]}
          error={errors.course1}
        />
        <FormField
          label="Course 2"
          type="select"
          value={formData.course2}
          onChange={(val) => updateField("course2", val)}
          required
          options={[
            { value: "", label: "Select Course 2" },
            ...courses?.map((c) => ({
              value: c.gen_courses_id,
              label: c.course_name,
            })),
          ]}
          error={errors.course2}
        />
        <FormField
          label="Course 3"
          type="select"
          value={formData.course3}
          onChange={(val) => updateField("course3", val)}
          required
          options={[
            { value: "", label: "Select Course 3" },
            ...courses?.map((c) => ({
              value: c.gen_courses_id,
              label: c.course_name,
            })),
          ]}
          error={errors.course3}
        />
      </div>
    </CollapsibleSection>
  )
}
