import * as z from "zod/mini";
import { contactSection, interests } from "@/v3/a2p2/content/home";
const experience = contactSection.experience;
/** v9 counselling form schema: the live fields, with course preference as checkboxes (one or more). */
export const schema = z.object({
    phone: z.string().check(z.trim(), 
    // digits only, any country; India's 10-digit rule is checked with the chosen country code on submit
    z.regex(/^\d{6,14}$/, "Enter a valid phone number.")),
    experience: z.enum(experience, { error: "Choose your work experience." }),
    name: z.string().check(z.trim(), z.minLength(2, "Enter your full name."), z.maxLength(80, "Use 80 characters or fewer."), z.regex(/^[\p{L} .'-]+$/u, "Use letters only in your name.")),
    email: z.string().check(z.trim(), z.email("Enter an email like name@example.com.")),
    programs: z.array(z.enum(interests)).check(z.minLength(1, "Choose at least one course preference.")),
    updates: z.boolean(),
});
/** EMI / admissions request: just name, email and mobile number. */
export const contactSchema = z.object({
    phone: schema.shape.phone,
    name: schema.shape.name,
    email: schema.shape.email,
});
/** the 2027 program pages' form: everything but work experience (client, 30 Dec 2026) */
export const programFormSchema = z.omit(schema, { experience: true });
