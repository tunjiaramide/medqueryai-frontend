'use client';
import { useState } from "react";
import UserInfoForm from "@/components/UserInfoForm";
import DoctorStep from "@/components/DoctorStep";
import { FormData } from '@/types/formDataTypes';
import DentistStep from "@/components/DentistStep";
import DefaultStep from "@/components/DefaultStep";
import submitEnquiry from "@/utils/submitEnquiry";


export default function Home() {

  const [formData, setFormData] = useState<FormData>({
    fullname: '',
    email: '',
    phonenumber: '',
    enquiryType: '',
    complaint: '',
    duration: '',
    severity: '',
    existingConditions: '',
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  function handleNextStep() {
    console.log("Form data so far:", formData);
    setCurrentStep(currentStep + 1);
  }

  function handlePrevStep() {
    setCurrentStep(currentStep - 1);
  }

  // This function handles the final submit
  async function handleSubmit() {
    setLoading(true);
    setMessage(null);
    setAiResponse(null);

    const result = await submitEnquiry(formData);

    setLoading(false);
    setMessage(result.message);
    setAiResponse(result.aiResponse || null);

    if (result.success) {
      setCurrentStep(3); 
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">

        {currentStep === 1 && (
          <UserInfoForm
            formData={formData}
            setFormData={setFormData}
            onNext={handleNextStep}
          />
        )}

        {currentStep === 2 && formData.enquiryType === "doctor" && (
          <DoctorStep
            formData={formData}
            setFormData={setFormData}
            onBack={handlePrevStep}
            onNext={handleSubmit}
          />
        )}

        {currentStep === 2 && formData.enquiryType === "dentist" && (
          <DentistStep
            formData={formData}
            setFormData={setFormData}
            onBack={handlePrevStep}
            onNext={handleSubmit}
          />
        )}

        {currentStep === 2 && formData.enquiryType === "other" && (
          <DefaultStep
            formData={formData}
            setFormData={setFormData}
            onBack={handlePrevStep}
            onNext={handleSubmit}
          />
        )}

        {currentStep === 3 && (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-semibold text-indigo-700">Thank you!</h2>
            <p>{message || "Your enquiry has been submitted."}</p>
            {aiResponse && (
              <div className="mt-4 p-4 bg-gray-100 rounded-md text-left text-gray-800 whitespace-pre-line">
                <strong>AI Response:</strong>
                <p>{aiResponse}</p>
              </div>
            )}
          </div>
        )}

        {loading && (
          <div className="text-center text-indigo-600 font-semibold mt-4">Submitting...</div>
        )}

        {message && currentStep !== 3 && (
          <div className="text-center text-red-600 font-semibold mt-4">{message}</div>
        )}
      </div>
    </div>
  );
}
