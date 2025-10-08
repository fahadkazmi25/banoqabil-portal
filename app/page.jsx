
// import Image from "next/image";
import Form from "@/components/Form/Form";
export default function Home() {
  return (
    <div className="flex-1 container mx-auto px-4 py-4 relative overflow-hidden">
      <h2 className="text-left text-2xl font-semibold ml-4 sm:ml-0">
      Bano Qabil Pakistan Registration Form
      </h2>
      <h2 className="text-left text-sm mt-2 ml-4 sm:ml-0 text-gray-600">
        Let&apos;s Get Started
      </h2>
     
      
      <Form/>
      {/* <StepperForm /> */}
    </div>
  );
}
