import React, { ChangeEvent, FormEvent } from "react";
import { FormData } from '@/types/formDataTypes';

interface DefaultStepProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onBack: () => void;
  onNext: () => void;
  submitButtonText?: string;
}

export default function DefaultStep({ formData, setFormData, onBack, onNext, submitButtonText = "Submit" }: DefaultStepProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
      <h2 className="text-2xl font-semibold text-indigo-700 mb-4 text-center">General Enquiry</h2>

      <div>
        <label htmlFor="generalIssue" className="block text-sm font-medium text-gray-700 mb-1">
          Please describe your general issue:
        </label>
        <textarea
          id="generalIssue"
          name="generalIssue"
          required
          value={formData.generalIssue || ""}
          onChange={handleChange}
          rows={5}
          placeholder="Explain your issue or question here..."
          className="w-full border border-gray-300 rounded-md px-3 py-2 resize-y focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Categorize your enquiry (optional):
        </label>
        <input
          type="text"
          id="category"
          name="category"
          value={formData.category || ""}
          onChange={handleChange}
          placeholder="e.g. insurance, billing, other"
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
