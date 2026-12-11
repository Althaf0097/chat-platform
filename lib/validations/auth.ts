import z from "zod";

export const registerSchema = z.object({
    name: z.string().min(2, "Name must contain atleast Two characters"),

    email: z.string().email("Enter a valid email address"),

    password: z.string().min(8, "Password must contain atleast 8 charaters"),
});

export type RegisterInput = z.infer<typeof registerSchema>;