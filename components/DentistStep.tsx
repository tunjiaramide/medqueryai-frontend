import React, { ChangeEvent, FormEvent } from "react";
import { FormData } from '@/types/formDataTypes';

interface DentistStepProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onBack: () => void;
  onNext: () => void;
  submitButtonText?: string;
}

export default function DentistStep({ formData, setFormData, onBack, onNext, submitButtonText = "Submit" }: DentistStepProps) {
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
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4 text-center">Dentist Enquiry</h2>

      <div>
        <label htmlFor="reasonForVisit" className="block text-sm font-medium text-gray-700 mb-1">
          Reason for Visit:
        </label>
        <select
          id="reasonForVisit"
          name="reasonForVisit"
          required
          value={formData.reasonForVisit || ""}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="" disabled>
            Select a reason
          </option>
          <option value="cleaning">Cleaning</option>
          <option value="pain">Pain or Discomfort</option>
          <option value="checkup">Routine Check-up</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="dentalIssues" className="block text-sm font-medium text-gray-700 mb-1">
          Describe any recent dental issues or pain:
        </label>
        <textarea
          id="dentalIssues"
          name="dentalIssues"
          value={formData.dentalIssues || ""}
          onChange={handleChange}
          rows={4}
          placeholder="Describe your symptoms or concerns"
          className="w-full border border-gray-300 rounded-md px-3 py-2 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <select
            id="lastVisit"
            name="lastVisit"
            value={formData.lastVisit || ""}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
            <option value="" disabled>
                Select last dental visit
            </option>
            <option value="never">Never</option>
            <option value="less_than_6_months">Less than 6 months ago</option>
            <option value="6_to_12_months">6 to 12 months ago</option>
            <option value="more_than_1_year">More than 1 year ago</option>
        </select>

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
