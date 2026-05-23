import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { RegisterForm } from "@/components/forms/auth-form";

export const metadata: Metadata = {
  title: "Sign up",
};

export default function RegisterPage() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-16">
      <RegisterForm />
    </Container>
  );
}
