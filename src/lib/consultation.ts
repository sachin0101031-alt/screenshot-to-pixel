export type Intent = "buy" | "sell" | "both";

export type ConsultationValues = {
  name: string;
  email: string;
  phone: string;
  intent: Intent | "";
  message: string;
};

export type ConsultationErrors = Partial<Record<keyof ConsultationValues, string>>;

export const emptyConsultation: ConsultationValues = {
  name: "",
  email: "",
  phone: "",
  intent: "",
  message: "",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Checks the consultation form. Name, email and "I want to" are required; phone is
 * optional but must look like a phone number when given. Nothing is sent or stored.
 */
export function validateConsultation(values: ConsultationValues): ConsultationErrors {
  const errors: ConsultationErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();

  if (!name) errors.name = "Please tell me your name.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!email) errors.email = "Please add your email so I can reply.";
  else if (!EMAIL.test(email) || email.length > 255)
    errors.email = "That email doesn't look right. Try the format name@example.com.";

  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (!/^[\d\s().+-]+$/.test(phone) || digits.length < 10 || digits.length > 15)
      errors.phone = "Please enter a phone number with at least 10 digits, or leave it blank.";
  }

  if (!values.intent) errors.intent = "Please choose whether you want to buy, sell or both.";

  if (values.message.length > 1000)
    errors.message = "Please keep your message under 1,000 characters.";

  return errors;
}
