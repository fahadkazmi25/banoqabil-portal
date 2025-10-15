"use client"
import { useState, useMemo } from "react";
import z from "zod";
import { educationSchema, formSchema } from "@/lib/validations/validation";
import { useCountries } from "@/lib/hooks/useCountries";
import { useProvinces } from "@/lib/hooks/useProvinces";
import { useDistricts } from "@/lib/hooks/useDistricts";
import { useTehsils } from "@/lib/hooks/useTehsils";
import { useCourses } from "../hooks/useCourses";
import { useUniversities } from "../hooks/useUniversities";
import { useStudyLevels } from "../hooks/useStudyLevels";
import { submitStudentApplication } from "../api"; // Add this import
import toast from "react-hot-toast";

const INITIAL_FORM_STATE = {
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
  educations: [
    {
      qualification: "",
      schoolCollegeInstitute: "",
      boardUniversity: "",
      file: null,
    },
  ],
  documents: []  
};

export const useFormLogic = () => {
  // API Data Hooks
  const { data: countries, loading: loadingCountries, error: errorCountries } = useCountries();
  const { data: provinces, loading: loadingProvinces, error: errorProvinces } = useProvinces();
  const { data: districts, loading: loadingDistricts, error: errorDistricts } = useDistricts();
  const { data: tehsils, loading: loadingTehsils, error: errorTehsils } = useTehsils();
  const { data: courses, loading: loadingCourses, error: errorCourses } = useCourses();
  const { data: universities, loading: loadingUniversities, error: errorUniversities } = useUniversities();
  const { data: levels, loading: loadingLevels, error: errorLevels } = useStudyLevels();

  // Form State
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  // console.log(formData.documents,"documents")
  const [errors, setErrors] = useState({});
  
  // Submission States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Filtered Data
  const filteredDistricts = useMemo(
    () => districts.filter((d) => d.gen_province_state_id === Number(formData.province)),
    [districts, formData.province]
  );

  const filteredTehsils = useMemo(
    () => tehsils.filter((t) => t.gen_district_id === Number(formData.district)),
    [tehsils, formData.district]
  );
  const updateDocuments = (files) => {
    setFormData(prev => ({
      ...prev,
      documents: [...prev.documents, ...files]
    }));
  };
  
  const removeDocument = (index) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };
  
  // Field Update Handler
  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Validate individual field
    try {
      formSchema.shape[field].parse(value);
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    } catch (err) {
      if (err.errors?.[0]) {
        setErrors((prev) => ({ ...prev, [field]: err.errors[0].message }));
      }
    }
  };

  // Education Field Update Handler
  const updateEducationField = (index, field, value) => {
    setFormData((prev) => {
      const updated = [...prev.educations];
      updated[index][field] = value;
      return { ...prev, educations: updated };
    });

    // Validate individual field
    try {
      educationSchema.shape[field].parse(value);
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[`educations.${index}.${field}`];
        return newErrors;
      });
    } catch (err) {
      if (err.errors?.[0]) {
        setErrors((prev) => ({
          ...prev,
          [`educations.${index}.${field}`]: err.errors[0].message,
        }));
      }
    }
  };

  // Add Education Entry
  const addEducation = () => {
    setFormData((prev) => ({
      ...prev,
      educations: [
        ...prev.educations,
        { qualification: "", schoolCollegeInstitute: "", boardUniversity: "", file: null },
      ],
    }));
  };

  // Remove Education Entry
  const removeEducation = (index) => {
    setFormData((prev) => ({
      ...prev,
      educations: prev.educations.filter((_, i) => i !== index),
    }));
  };

  // Scroll to First Error
  const scrollToFirstError = () => {
    setTimeout(() => {
      const firstErrorField = document.querySelector('[data-error="true"]');
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 100);
  };
  const prepareFormDataForSubmission = (validatedData) => {
    const formData = new FormData();
  
    // Append primitive fields directly (preserves types)
    formData.append("StudentFullName", validatedData.fullName);
    formData.append("DateOfBirth", validatedData.dateOfBirth);
    formData.append("Gender", validatedData.gender || "");
    formData.append("Email", validatedData.emailAddress || "");
    formData.append("Address", validatedData.streetNo || "");
    formData.append("PhoneNumber1", validatedData.phoneNumber || "");
    formData.append("ContactType", validatedData.preferredContactMethod || "");
    formData.append("FatherGuardianName", validatedData.fatherGuardianName || "");
    formData.append("FatherGuardianPhoneNumber", validatedData.fatherGuardianPhone || "");
    formData.append("CreatedBy", validatedData.fullName);
    
    // Numbers
    formData.append("GenProvinceStateId", Number(validatedData.province || 0));
    formData.append("GenDistrictId", Number(validatedData.district || 0));
    formData.append("GenTehsilId", Number(validatedData.tehsil || 0));
    formData.append("GenCityId", 0);
    formData.append("GenCountryId", 1);
    formData.append("PrefGenCityId", validatedData.preferredTrainingCity);
    formData.append("PrefGenCenterId", 0);
    
    formData.append("PrefGenCenterName", "new ");
    formData.append("ApplicationStatus", "Pending");
    
    // Booleans
    formData.append("IsActive", true);
    formData.append("IsDeleted", false);
    
    formData.append("StudentRegNumber", "asy");
    formData.append("AspNetUsersId", "aosiao");
    formData.append("CityName", validatedData.cityVillageTown || "");
    formData.append("TagName", validatedData.role || "");
  
    // Arrays - append each item individually
    const courses = [
      validatedData.course1,
      validatedData.course2,
      validatedData.course3
    ].filter(Boolean);
    
    courses.forEach(course => {
      formData.append("coursepreference", course);
      formData.append("gencoursesid", course);
    });
  
    validatedData.educations.forEach((e) => {
      formData.append("qualificationName", e.qualification);
      formData.append("collegename", e.schoolCollegeInstitute);
      formData.append("institution", e.boardUniversity);
      formData.append("institutionid", e.boardUniversity);
      formData.append("infoType", "Education");
      formData.append("edudocumentCategories", "Education Certificate");
    });
  
    formData.append("documentCategories", "CNIC/FormB");
  
    // Attach files
    validatedData.educations.forEach((edu) => {
      if (edu.file) formData.append("edufiles", edu.file);
    });
  
    if (validatedData.documents?.length > 0) {
      validatedData.documents.forEach((file) =>
        formData.append("files", file)
      );
    }
  
    return formData;
  };
  


  // Form Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Reset submission states
    setSubmitError(null);
    setSubmitSuccess(false);
  
    try {
      // Validate form data
      const validatedData = formSchema.parse(formData);
      // console.log("✅ Form validation passed:", validatedData);
      setErrors({});
  
      // Prepare FormData for API
      const submissionData = prepareFormDataForSubmission(validatedData);
      
      // Set loading state
      setIsSubmitting(true);
  
      // Show loading toast
      // const loadingToast = toast.loading('Submitting application...');
  
      // Submit to API
      const result = await submitStudentApplication(submissionData);
      
      // Dismiss loading toast
      // toast.dismiss(loadingToast);
      
      // console.log("✅ Form submitted successfully:", result);
      
      // Show success toast with API message
      const successMessage = result?.message || "Application submitted successfully!";
      toast.success(successMessage);
      
      setSubmitSuccess(true);
      
      // Reset form after successful submission
      setFormData(INITIAL_FORM_STATE);
      
      return true;
    } catch (error) {
      // console.log("❌ Error:", error);
  
      // Handle validation errors
      if (error instanceof z.ZodError && error.issues) {
        const fieldErrors = {};
        error.issues.forEach((issue) => {
          const path = issue.path.join(".");
          fieldErrors[path] = issue.message;
        });
        setErrors(fieldErrors);
        // console.log("❌ Validation errors:", fieldErrors);
        
        // toast.error('Please fix the validation errors', {
        //   duration: 4000,
        //   position: 'top-center',
        // });
        
        scrollToFirstError();
      } else {
        // Handle submission errors from API
        const errorMessage = error.message || "Failed to submit application. Please try again.";
        setSubmitError(errorMessage);
        // console.error("❌ Submission error:", errorMessage);
        
        toast.error(errorMessage);
      }
      
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };
  

  return {
    // Data
    formData,
    errors,
    countries,
    provinces,
    filteredDistricts,
    filteredTehsils,
    universities,
    courses,
    levels,
    
    // Loading States
    loadingCountries,
    loadingProvinces,
    loadingDistricts,
    loadingTehsils,
    loadingCourses,
    loadingLevels,
    loadingUniversities,
    isSubmitting, // New: submission loading state
    
    // Error States
    errorCountries,
    errorProvinces,
    errorDistricts,
    errorTehsils,
    errorCourses,
    errorLevels,
    errorUniversities,
    submitError, // New: submission error state
    
    // Success State
    submitSuccess, // New: submission success state
    
    // Handlers
    updateField,
    updateEducationField,
    addEducation,
    removeEducation,
    handleSubmit,
    removeDocument,
    updateDocuments
  };
};