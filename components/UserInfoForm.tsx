import React, { ChangeEvent, FormEvent } from 'react';


interface FormData {
  fullname: string;
  email: string;
  phonenumber?: string;
  enquiryType: string;
}

interface UserInfoFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onNext: () => void;
}


export default function UserInfoForm({ formData, setFormData, onNext }: UserInfoFormProps) {

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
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
      <h2 className="text-2xl font-semibold text-black-700 mb-4 text-center">Medical Enquiry AI Form</h2>
      
      <div>
        <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-1">
          Full Name:
        </label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          required
          value={formData.fullname}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email Address:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      
      <div>
        <label htmlFor="phonenumber" className="block text-sm font-medium text-gray-700 mb-1">
          Phone Number:
        </label>
        <input
          type="tel"
          id="phonenumber"
          name="phonenumber"
          value={formData.phonenumber || ''}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>
      
      <div>
        <label htmlFor="enquiryType" className="block text-sm font-medium text-gray-700 mb-1">
          Choose enquiry type:
        </label>
        <select
          id="enquiryType"
          name="enquiryType"
          required
          value={formData.enquiryType}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option value="">Select one</option>
          <option value="doctor">See a Doctor</option>
          <option value="dentist">See a Dentist</option>
          <option value="other">Other</option>
        </select>
      </div>
      
      <button
        type="submit"
        className="w-full bg-green-600 text-white py-2 rounded-md font-semibold hover:bg-green-700 transition"
      >
        Next
      </button>
      
      <p className="text-center text-gray-400 text-xs mt-4">Powered by AI</p>
    </form>
  );
}
