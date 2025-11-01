import { z } from "zod";

// Education schema for array items
export const educationSchema = z.object({
  qualification: z
    .string()
    .min(1, "Qualification is required"),
  schoolCollegeInstitute: z
    .string()
    .min(2, "Institute name is required")
    .max(50, "Institute name must be under 50 characters"),
  boardUniversity: z
    .string()
    .min(1, "Board/University is required"),
    file: z
    .instanceof(File, { message: "Degree certificate is required" })
    .refine((file) => file.size <= 5 * 1024 * 1024, "File size must be less than 5MB")
    .refine(
      (file) => ['image/jpeg', 'image/png', 'application/pdf'].includes(file.type),
      "Only JPG, PNG, or PDF files are allowed"
    ),
});

// Main form schema
export const formSchema = z.object({
  // Role Section
  role: z
    .string()
    .min(1, "Role is required"),

  // Address Section
  province: z
    .string()
    .min(1, "Province is required"),
  district: z
    .string()
    .min(1, "District is required"),
  tehsil: z
    .string()
    .min(1, "Tehsil is required"),
  cityVillageTown: z
    .string()
    .min(2, "City/Village/Town is required"),
  streetNo: z
    .string()
    .optional(),

  // Personal Info Section
  fullName: z
    .string()
    .min(3, "Full name must be valid")
    .max(50, "Full name must be under 50 characters"),
  gender: z
    .string()
    .min(1, "Gender is required"),
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required"),

  // Student Contact Section
  phoneNumber: z
    .string()
    .regex(/^\d{11}$/, "Phone number must be exactly 11 digits"),
  emailAddress: z
    .string()
    .email("Invalid email address")
    .min(1, "Email address is required"),
  preferredContactMethod: z
    .string()
    .min(1, "Preferred contact method is required"),

  // Guardian Contact Section
  fatherGuardianName: z
    .string()
    .min(3, "Guardian name must be at least 3 characters")
    .max(50, "Guardian name must be under 50 characters"),
  fatherGuardianPhone: z
    .string()
    .regex(/^\d{11}$/, "Guardian phone must be exactly 11 digits"),

  // Course Selection Section
  course1: z
    .string()
    .min(1, "At least one course must be selected"),
  course2: z
    .string()
    .optional(),
  course3: z
    .string()
    .optional(),

  // Center Preferences Section
  preferredTrainingCity: z
    .string()
    .min(1, "Preferred training city is required"),
  preferredTrainingCenter: z
    .string()
    .min(1, "Preferred training center is required"),

  // Education Section
  educations: z
    .array(educationSchema)
    .min(1, "At least one education record is required"),

  // Documents Section
  documents: z
    .array(z.instanceof(File))
    .min(1, "At least one document is required")
    .refine(
      (files) => {
        // Check if all files are within 5MB
        return files.every(file => file.size <= 5 * 1024 * 1024);
      },
      {
        message: "Each file must be less than 5MB"
      }
    )
    .refine(
      (files) => {
        // Check if all files are valid types (images or PDF)
        const validTypes = [
          'image/jpeg',
          'image/jpg', 
          'image/png',
          'image/gif',
          'image/webp',
          'image/bmp',
          'image/svg+xml',
          'application/pdf'
        ];
        return files.every(file => validTypes.includes(file.type));
      },
      {
        message: "Only image files (JPEG, PNG, GIF, WebP, BMP, SVG) and PDF are allowed"
      }
    )
}).superRefine((data, ctx) => {
  // ✅ Course uniqueness validation
  const courses = [
    { value: data.course1, field: "course1" },
    { value: data.course2, field: "course2" },
    { value: data.course3, field: "course3" }
  ];

  // Filter out empty courses
  const selectedCourses = courses.filter(c => c.value && c.value.trim() !== "");

  // Check for duplicates
  const courseValues = selectedCourses.map(c => c.value);
  const duplicates = courseValues.filter((value, index) => 
    courseValues.indexOf(value) !== index
  );

  // Add errors to duplicate fields
  if (duplicates.length > 0) {
    selectedCourses.forEach(course => {
      if (duplicates.includes(course.value)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "This course has already been selected. Please choose a different course.",
          path: [course.field]
        });
      }
    });
  }
});

// Export type for TypeScript (optional, but useful) 