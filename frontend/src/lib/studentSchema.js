import {z} from "zod";

const clean = (text) => text.replace(/[<>]/g, "");

const studentSchema = z.object({
    Name: z
      .string()
      .min(4, "must be 4 character")
      .max(20, "maximum 20 character")
      .trim()
      .regex(/^[A-Za-z ]+$/, "invalid name")
      .transform(clean),

    email: z
      .string()
      .trim()
      .email("enter valid email")
      .toLowerCase()
      .transform(clean),

    age: z
      .number()
      .int("must be integer")
      .min(18, "must be 18 or above")
      .max(60, "must be 60 or below"),

    course: z
      .string()
      .min(1, "Please select course")
});

export { studentSchema };