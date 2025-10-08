export default function ProgressBar({ currentStep, totalSteps }) {
  const progressPercentage = (currentStep / totalSteps) * 100

  return (
    <div className="w-full ">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-600">
          {currentStep}/{totalSteps}
        </span>
      </div>

      <div className="w-full bg-[#F0F1F3] h-[20px] rounded-full ">
        <div
          className="bg-[#298178] h-[20px] rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  )
}
