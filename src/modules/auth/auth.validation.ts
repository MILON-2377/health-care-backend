import z from "zod";


/**
 *   id            String   @id @default(uuid())
    name          String
    email         String   @unique
    image         String
    role          UserRole @default(PATIENT)
    emailVerified Boolean  @default(false)
    createdAt     DateTime @default(now())
    updatedAt     DateTime @updatedAt

    accounts Account[]
    sessions Session[]

    doctor Doctor?
    patient Patient?
    notifications Notification[]

 */

export const signUpSchema = z.object({
    email: z.email("Email is required"),
    name: z.string().min(1, "Name is required").optional(),
    password: z.string().min(6, "Password must be at least 6 characters"),

});



export const signInSchema = z.object({
    email: z.email("Email is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
});


export const forgotPasswordSchema = z.object({
    email: z.email("Email is required"),
});

export const resetPasswordSchema = z.object({
    token: z.string().min(1, "Token is required"),
    newPassword: z.string().min(6, "New password must be at least 6 characters"),
});

export const verifyEmailSchema = z.object({
    token: z.string().min(1, "Token is required"),
}); 


export const resendVerificationEmailSchema = z.object({
    email: z.email("Email is required"),
});


export const changePasswordSchema = z.object({
    currentPassword: z.string().min(6, "Current password must be at least 6 characters"),
    newPassword: z.string().min(6, "New password must be at least 6 characters"),
});


export const updateProfileSchema = z.object({
    name: z.string().min(1, "Name is required").optional(),
    email: z.email("Email is required").optional(),
    image: z.string().url("Image must be a valid URL").optional(),
});


export const deleteAccountSchema = z.object({
    password: z.string().min(6, "Password must be at least 6 characters"),
});

export const refreshTokenSchema = z.object({
    refreshToken: z.string().min(1, "Refresh token is required"),
});

export const logoutSchema = z.object({
    refreshToken: z.string().min(1, "Refresh token is required"),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type ResendVerificationEmailInput = z.infer<typeof resendVerificationEmailSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
export type RefreshTokenInput = z.infer<typeof refreshTokenSchema>;
export type LogoutInput = z.infer<typeof logoutSchema>;