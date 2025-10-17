import { useMemo } from 'react';
export default function ProgressBar({ formData }) {
  const { currentStep, totalSteps, percentage } = useProgress(formData);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          {currentStep}/{totalSteps}
        </span>
      </div>

      <div className="w-full bg-[#F0F1F3] h-[20px] rounded-full">
        <div
          className="bg-[#298178] h-[20px] rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}


export const useProgress = (formData) => {
  const calculateSectionProgress = useMemo(() => {
    const sections = [
      { id: 1, fields: ['role'] },
    
      { id: 2, fields: ['province'] },

      { id: 3, fields: ['district'] },

      { id: 4, fields: ['tehsil', 'cityVillageTown', 'streetNo'] },

      { id: 5, fields: ['fullName', 'gender', 'dateOfBirth'] },

      { id: 6, fields: ['phoneNumber', 'emailAddress', 'preferredContactMethod'] },

      { id: 7, fields: ['fatherGuardianName', 'fatherGuardianPhone'] },

      { id: 8, fields: ['course1', 'course2', 'course3', 'preferredTrainingCity', 'preferredTrainingCenter'] },

      { id: 9, fields: ['educations', 'documents'] }
    ];

    let completedSections = 0;

    sections.forEach(section => {
      if (section.id === 9) {
        const hasEducation = formData.educations.some(edu => 
          edu.qualification && edu.qualification.trim() !== ""
        );
        const hasDocuments = formData.documents.length > 0;
        if (hasEducation && hasDocuments) {
          completedSections++;
        }
      } else {
        const allFilled = section.fields.every(field => 
          formData[field] && formData[field].trim() !== ""
        );
        if (allFilled) {
          completedSections++;
        }
      }
    });

    return {
      currentStep: completedSections,
      totalSteps: 9,
      percentage: Math.round((completedSections / 9) * 100)
    };
  }, [formData]);

  return calculateSectionProgress;
};