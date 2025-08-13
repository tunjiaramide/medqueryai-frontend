import { FormData } from "../types/formDataTypes";

async function submitEnquiry(formData: FormData): Promise<{ success: boolean; message: string; aiResponse?: string }> {
  let payload: any = {
    fullname: formData.fullname,
    email: formData.email,
    phonenumber: formData.phonenumber,
    enquiryType: formData.enquiryType,
  };

  switch (formData.enquiryType) {
    case "doctor":
      payload = {
        ...payload,
        complaint: formData.complaint,
        duration: formData.duration,
        severity: formData.severity,
        existingConditions: formData.existingConditions,
      };
      break;
    case "dentist":
      payload = {
        ...payload,
        reasonForVisit: formData.reasonForVisit,
        dentalIssues: formData.dentalIssues,
        lastVisit: formData.lastVisit,
      };
      break;
    case "other":
      payload = {
        ...payload,
        generalIssue: formData.generalIssue,
        category: formData.category,
      };
      break;
    default:
      break;
  }

  try {
    const response = await fetch(process.env.NEXT_PUBLIC_API_URL!, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, message: errorData.message || "Submission failed" };
    }
    
    const data = await response.json();
    return {
      success: true,
      message: data.message || "Enquiry submitted successfully!",
      aiResponse: data.aiResponse,  // Assuming the API returns an AI response
    };

  } catch (error) {
    return { success: false, message: (error as Error).message || "Network error" };
  }
}

export default submitEnquiry;
