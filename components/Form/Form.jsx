"use client"

import { useState } from "react"
import ProgressBar from "@/components/Form/ProgressBar"
import RoleSection from "@/components/Sections/RoleSection"
import AddressSection from "@/components/Sections/AddressSection"
import PersonalInfoSection from "@/components/Sections/CourseSelectionSection"
import StudentContactSection from "@/components/Sections/StudentContactSection"
import GuardianContactSection from "@/components/Sections/GuardianContactSection"
import CenterPreferencesSection from "@/components/Sections/CenterPreferenceSection"
import EducationSection from "@/components/Sections/EducationSection"
import DocumentUploadsSection from "@/components/Sections/UploadDocumentsSection"
import CourseSelectionSection from "@/components/Sections/CourseSelectionSection"



export default function Form() {
  const [formData, setFormData] = useState({
    role: "",
    province: "",
    district: "",
    tehsil: "",
    cityVillageTown: "",
    streetNo: "",
    fullName: "",
    gender: "",
    dateOfBirth: "",
    phoneNumber: "",
    emailAddress: "",
    preferredContactMethod: "",
    fatherGuardianName: "",
    fatherGuardianPhone: "",
    course1: "",
    course2: "",
    course3: "",
    preferredTrainingCity: "",
    preferredTrainingCenter: "",
    qualification: "",
    schoolCollegeInstitute: "",
    boardUniversity: "",
  })

  const [errors, setErrors] = useState({})

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  const handleSubmit = () => {
    console.log("Form submitted:", formData)
  }

  return (
    <div className="w-full mb-14 mt-6 ">
   
      <ProgressBar currentStep={1} totalSteps={8} />

      <div className="bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden mt-6">
        <div className="p-6 md:p-8">
          
          <RoleSection formData={formData} updateField={updateField} errors={errors} />
          <AddressSection formData={formData} updateField={updateField} errors={errors} />
          <PersonalInfoSection formData={formData} updateField={updateField} />
          <StudentContactSection formData={formData} updateField={updateField} />
          <GuardianContactSection formData={formData} updateField={updateField} />
          <CourseSelectionSection formData={formData} updateField={updateField} />
          <CenterPreferencesSection formData={formData} updateField={updateField} />
          <EducationSection formData={formData} updateField={updateField} />
          <DocumentUploadsSection/>

          {/* Submit */}
          <div className=" mt-4">
            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                className="bg-[#298178] hover:bg-[#236b62] text-white px-8 py-3 rounded-3xl font-medium transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Submit
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
