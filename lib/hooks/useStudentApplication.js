// hooks/useStudentApplication.js
"use client";
import { useState } from "react";
import { submitStudentApplication } from "../api";

export function useStudentApplication() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const submitApplication = async (formState) => {
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Create FormData object
      const formData = new FormData();

      // Add basic fields
      formData.append("StudentFullName", formState.fullName);
      formData.append("DateOfBirth", formState.dateOfBirth);
      formData.append("Gender", formState.gender);
      formData.append("Email", formState.emailAddress);
      formData.append("Address", formState.streetNo);
      formData.append("PhoneNumber1", formState.phoneNumber);
      formData.append("ContactType", formState.preferredContactMethod);
      formData.append("FatherGuardianName", formState.fatherGuardianName);
      formData.append("FatherGuardianPhoneNumber", formState.fatherGuardianPhone);
      formData.append("CreatedBy", formState.fullName); // Required field
      
      // Add location IDs
      if (formState.province) formData.append("GenProvinceStateId", formState.province);
      if (formState.district) formData.append("GenDistrictId", formState.district);
      if (formState.tehsil) formData.append("GenTehsilId", formState.tehsil);
      if (formState.cityVillageTown) formData.append("GenCityId", formState.cityVillageTown);
      
      // Add preferred location
      if (formState.preferredTrainingCity) formData.append("PrefGenCityId", formState.preferredTrainingCity);
      if (formState.preferredTrainingCenter) formData.append("PrefGenCenterId", formState.preferredTrainingCenter);

      // Add course preferences as array
      const coursePreferences = [
        formState.course1,
        formState.course2,
        formState.course3
      ].filter(Boolean);
      
      coursePreferences.forEach((courseId, index) => {
        formData.append("coursepreference", courseId);
        formData.append("gencoursesid", courseId);
      });

      // Add education data
      formState.educations.forEach((edu, index) => {
        if (edu.qualification) {
          formData.append("qualificationName", edu.qualification);
        }
        if (edu.schoolCollegeInstitute) {
          formData.append("collegename", edu.schoolCollegeInstitute);
        }
        if (edu.boardUniversity) {
          formData.append("institution", edu.boardUniversity);
        }
        
        // Add education file if exists
        if (edu.file) {
          formData.append("edufiles", edu.file);
          formData.append("edudocumentCategories", "Education");
        }
      });

      // Submit the form
      const result = await submitStudentApplication(formData);
      setSuccess(true);
      return result;
      
    } catch (err) {
      setError(err.message || "Failed to submit application");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { submitApplication, loading, error, success };
}