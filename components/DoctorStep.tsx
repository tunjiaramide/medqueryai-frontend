import React, { ChangeEvent, FormEvent } from "react";
import { FormData } from '@/types/formDataTypes';

interface DoctorStepProps {
  formData: FormData;
  setFormData: React.Dispatch<
    React.SetStateAction<FormData>
  >;
  onBack: () => void;
  onNext: () => void;
  submitButtonText?: string;
}

export default function DoctorStep({ formData, setFormData, onBack, onNext, submitButtonText = "Submit" }: DoctorStepProps) {

const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4 text-center">Doctor Enquiry</h2>

        <div>
        <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
            Duration of Symptoms:
        </label>
        <select
            id="duration"
            name="duration"
            required
            value={formData.duration || ""}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
            <option value="" disabled>Select duration</option>
            <option value="less_than_24h">Less than 24 hours</option>
            <option value="1_to_3_days">1-3 days</option>
            <option value="more_than_3_days">More than 3 days</option>
        </select>
        </div>

        <div>
        <label htmlFor="severity" className="block text-sm font-medium text-gray-700 mb-1">
            Severity of Symptoms:
        </label>
        <select
            id="severity"
            name="severity"
            required
            value={formData.severity || ""}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
            <option value="" disabled>Select severity</option>
            <option value="mild">Mild</option>
            <option value="moderate">Moderate</option>
            <option value="severe">Severe</option>
        </select>
        </div>

        <div>
        <label htmlFor="existingConditions" className="block text-sm font-medium text-gray-700 mb-1">
            Existing Medical Conditions / Allergies:
        </label>
        <input
            type="text"
            id="existingConditions"
            name="existingConditions"
            value={formData.existingConditions || ""}
            onChange={handleChange}
            placeholder="e.g. diabetes, asthma, penicillin allergy"
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        </div>
      <div>
        <label htmlFor="complaint" className="block text-sm font-medium text-gray-700 mb-1">
          Please describe your complaint or illness:
        </label>
        <textarea
          id="complaint"
          name="complaint"
          required
          value={formData.complaint || ""}
          onChange={handleChange}
          rows={5}
          className="w-full border border-gray-300 rounded-md px-3 py-2 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Describe your symptoms, how long you've had them, etc."
        />
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400"
        >
          Back
        </button>

        <button
          type="submit"
          className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700 transition"
        >
          {submitButtonText}
        </button>
      </div>
    </form>
  );
}
