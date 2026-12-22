import { describe, expect, it } from "vitest";
import { validateConsultation, type ConsultationValues } from "@/lib/consultation";

const valid: ConsultationValues = {
  name: "Alex Rossi",
  email: "alex@example.com",
  phone: "647-555-0100",
  intent: "buy",
  message: "",
};

describe("validateConsultation", () => {
  it("accepts a complete form", () => {
    expect(validateConsultation(valid)).toEqual({});
  });

  it("requires name, email and an 'I want to' choice", () => {
    const errors = validateConsultation({ ...valid, name: " ", email: "", intent: "" });
    expect(Object.keys(errors).sort()).toEqual(["email", "intent", "name"]);
  });

  it("rejects a malformed email", () => {
    expect(validateConsultation({ ...valid, email: "alex@example" }).email).toBeDefined();
  });

  it("treats phone as optional but checks it when given", () => {
    expect(validateConsultation({ ...valid, phone: "" })).toEqual({});
    expect(validateConsultation({ ...valid, phone: "12345" }).phone).toBeDefined();
  });
});
