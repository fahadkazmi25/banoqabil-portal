"use client"
import React, { useState } from "react"
import FormField from "../Form/FormField"
import UploadField from "../Form/UploadField"
import { PlusCircle, Trash2Icon } from "lucide-react"
import CollapsibleSection from "../Form/CollapsibleSection"

export default function EducationSection() {
    const [educations, setEducations] = useState([
        {
            qualification: "",
            schoolCollegeInstitute: "",
            boardUniversity: "",
            file: null,
        },
    ])

    // ✅ Add new education block (up to 10)
    const addEducation = () => {
        if (educations.length < 10) {
            setEducations([
                ...educations,
                {
                    qualification: "",
                    schoolCollegeInstitute: "",
                    boardUniversity: "",
                    file: null,
                },
            ])
        }
    }

    // ✅ Remove one education block
    const removeEducation = (index) => {
        setEducations(educations.filter((_, i) => i !== index))
    }

    // ✅ Update field in a specific education block
    const updateField = (index, field, value) => {
        const updated = [...educations]
        updated[index][field] = value
        setEducations(updated)
    }

    return (
        <CollapsibleSection title="Student Educational Information" subtitle="Enter your educational details here" >
            {educations.map((edu, index) => (
                <div
                    key={index}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4 border-b border-gray-200 rounded-lg relative"
                >
                    <FormField
                        label="Qualification"
                        type="select"
                        value={edu.qualification}
                        onChange={(val) => updateField(index, "qualification", val)}
                        required
                        options={[
                            { value: "matric", label: "Matric" },
                            { value: "intermediate", label: "Intermediate" },
                            { value: "bachelors", label: "Bachelors" },
                            { value: "masters", label: "Masters" },
                        ]}
                    />

                    <FormField
                        label="School / College / Institute Name"
                        type="select"
                        value={edu.schoolCollegeInstitute}
                        onChange={(val) =>
                            updateField(index, "schoolCollegeInstitute", val)
                        }
                        required
                        options={[
                            { value: "school1", label: "School 1" },
                            { value: "school2", label: "School 2" },
                        ]}
                    />

                    <FormField
                        label="Board / University"
                        type="select"
                        value={edu.boardUniversity}
                        onChange={(val) => updateField(index, "boardUniversity", val)}
                        required
                        options={[
                            { value: "board1", label: "Board 1" },
                            { value: "board2", label: "Board 2" },
                        ]}
                    />

                    <UploadField
                        label="Upload Degree Or Any IT Course Certificate"
                        subLabel="Accepted formats: JPG, PNG, PDF | Max Size: 5MB"
                        error=""
                        onChange={(e) =>
                            updateField(index, "file", e.target.files[0] || null)
                        }
                    />

                    {/* ❌ Remove button */}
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

            {/* ➕ Add More button */}
            {educations.length < 10 && (
                <button
                    type="button"
                    onClick={addEducation}
                    className="flex items-center text-center justify-center w-full gap-2 mt-4 py-2 rounded-full text-sm font-medium
                     bg-[#EAF4F3] text-[#2C8E84] hover:bg-[#D6EFEC] transition-colors"

                >
                    <PlusCircle className="text-lg font-bold" />
                    {/* <span className="text-lg font-bold">＋</span> */}
                    Add More Education
                </button>
            )}
        </CollapsibleSection>
    )
}
