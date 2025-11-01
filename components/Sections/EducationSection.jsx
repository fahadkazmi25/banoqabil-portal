"use client";
import React from "react";
import FormField from "../Form/FormField";
import UploadField from "../Form/UploadField";
import { PlusCircle, Trash2Icon } from "lucide-react";
import CollapsibleSection from "../Form/CollapsibleSection";
import FilePreview from "../Form/FilePreview";

export default function EducationSection({
  educations,
  updateEducationField,
  addEducation,
  removeEducation,
  errors,
  studylevels,
  university,
}) {
  return (
    <CollapsibleSection
      title="Student Educational Information"
      subtitle="Enter your educational details here"
    >
      {educations?.map((edu, index) => (
        <div
          key={index}
          className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-b border-gray-200 rounded-lg relative"
        >
          {/* Qualification */}
          <FormField
            label="Qualification"
            type="select"
            value={edu.qualification}
            onChange={(val) =>
              updateEducationField(index, "qualification", val)
            }
            required
            error={errors[`educations.${index}.qualification`]}
            options={[
              { value: "", label: "Select study level" },
              ...studylevels?.map((c) => ({
                value: c.gen_study_level_id,
                label: c.level_name,
              })),
            ]}
          />

          {/* Institute Name */}
          <FormField
            label="School / College / Institute Name"
            type="text"
            value={edu.schoolCollegeInstitute}
            error={errors[`educations.${index}.schoolCollegeInstitute`]}
            onChange={(val) =>
              updateEducationField(index, "schoolCollegeInstitute", val)
            }
            placeholder="Enter school/college/institute name"
            alphabeticOnly
            maxLength={50}
            required
          />

          {/* Board / University */}
          <FormField
            label="Board / University"
            type="select"
            value={edu.boardUniversity}
            error={errors[`educations.${index}.boardUniversity`]}
            onChange={(val) =>
              updateEducationField(index, "boardUniversity", val)
            }
            required
            options={[
              { value: "", label: "Select univeristy/board" },
              ...university?.map((u) => ({
                value: u.gen_university_id,
                label: u.university_board_name,
              })),
            ]}
          />

          {/* Upload File */}
          <UploadField
            id={`fileInput-${index}`}
            label="Upload Degree Or Any IT Course Certificate"
            subLabel="Accepted formats: JPG, PNG, PDF | Max Size: 2MB"
            value={edu.file}
            removeFile={() => updateEducationField(index, "file", null)}
            error={errors[`educations.${index}.file`]}
            onChange={(e) =>
              updateEducationField(index, "file", e.target.files[0] || null)
            }
          />
          <FilePreview
            file={edu.file}
            onRemove={() => updateEducationField(index, "file", null)}
          />

          {/* Remove Button */}
          {index > 0 && (
            <div className="col-span-1 md:col-span-2 flex justify-end mt-2">
              <button
                type="button"
                onClick={() => removeEducation(index)}
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                         bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
              >
                <Trash2Icon className="w-4 h-4" />
                Remove
              </button>
            </div>
          )}
        </div>
      ))}

      {/* ➕ Add More Education */}
      {educations.length < 10 && (
        <button
          type="button"
          onClick={addEducation}
          className="flex items-center text-center justify-center w-full gap-2 mt-4 py-2 rounded-full text-sm font-medium
                     bg-[#EAF4F3] text-[#2C8E84] hover:bg-[#D6EFEC] transition-colors"
        >
          <PlusCircle className="text-lg font-bold" />
          Add More Education
        </button>
      )}
    </CollapsibleSection>
  );
}
