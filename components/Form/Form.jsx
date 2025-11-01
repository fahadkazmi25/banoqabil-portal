"use client";

import ProgressBar from "@/components/Form/ProgressBar";
import RoleSection from "@/components/Sections/RoleSection";
import AddressSection from "@/components/Sections/AddressSection";
import PersonalInfoSection from "@/components/Sections/PersonalInfoSection";
import StudentContactSection from "@/components/Sections/StudentContactSection";
import GuardianContactSection from "@/components/Sections/GuardianContactSection";
import CenterPreferencesSection from "@/components/Sections/CenterPreferenceSection";
import EducationSection from "@/components/Sections/EducationSection";
import DocumentUploadsSection from "@/components/Sections/UploadDocumentsSection";
import CourseSelectionSection from "@/components/Sections/CourseSelectionSection";
import { useFormLogic } from "@/lib/functions/useFormLogic";

export default function Form() {
  const {
    formData,
    errors,
    provinces,
    filteredDistricts,
    filteredTehsils,
    updateField,
    updateEducationField,
    addEducation,
    removeEducation,
    handleSubmit,
    courses,
    levels,
    universities,
    centers,
    isSubmitting,
    submitError,
    removeDocument,
    updateDocuments,
    submitSuccess,
  } = useFormLogic();
  console.log(centers,"centers")
  // console.log(formData.educations,"formdata")

  if (submitSuccess) {
    return (
      <div className="w-full mb-14 mt-6">
        <div className="bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden mt-6 p-8 text-center">
          <div className="text-green-600 text-6xl mb-4">✓</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Application Submitted Successfully!
          </h2>
          <p className="text-gray-600 mb-6">
            Thank you for submitting your application. We will review it and get
            back to you soon.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#2C8E84] hover:bg-[#26857B] text-white px-6 py-2 rounded-3xl transition-colors"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full mb-14 mt-6">
     <ProgressBar currentStep={1} totalSteps={9} formData={formData} errors={errors} />

      <div className="bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden mt-6">
      <div className={`p-6 md:p-8 ${isSubmitting ? 'pointer-events-none opacity-60' : ''}`}>
          {/* Success Message */}
          {/* {submitSuccess && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                ✓ Application submitted successfully!
              </p>
            </div>
          )} */}

          {/* Error Message */}
          {/* {submitError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 font-medium">✗ {submitError}</p>
            </div>
          )} */}

          <RoleSection
            formData={formData}
            updateField={updateField}
            errors={errors}
          />

          <AddressSection
            formData={formData}
            updateField={updateField}
            errors={errors}
            provinces={provinces}
            districts={filteredDistricts}
            tehsils={filteredTehsils}
          />

          <PersonalInfoSection
            formData={formData}
            updateField={updateField}
            errors={errors}
          />

          <StudentContactSection
            formData={formData}
            updateField={updateField}
            errors={errors}
          />

          <GuardianContactSection
            formData={formData}
            updateField={updateField}
            errors={errors}
          />

          <CourseSelectionSection
            formData={formData}
            courses={courses}
            updateField={updateField}
            errors={errors}
          />

          <CenterPreferencesSection
            districts={filteredDistricts}
            centers={centers}
            formData={formData}
            updateField={updateField}
            errors={errors}
          />

          <EducationSection
            educations={formData.educations}
            university={universities}
            studylevels={levels}
            updateField={updateField}
            updateEducationField={updateEducationField}
            addEducation={addEducation}
            removeEducation={removeEducation}
            errors={errors}
          />

          <DocumentUploadsSection
            formData={formData}
            updateDocuments={updateDocuments}
            removeDocument={removeDocument}
            errors={errors}
          />

          {/* Submit Button */}
          <div className="mt-4">
            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`
                  bg-[#298178] hover:bg-[#236b62] text-white 
                  px-8 py-3 rounded-3xl font-medium 
                  transition-colors duration-200 
                  shadow-md hover:shadow-lg
                  disabled:opacity-50 disabled:cursor-not-allowed
                  flex items-center gap-2
                `}
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>Submit</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
