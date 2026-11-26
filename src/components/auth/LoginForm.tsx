"use client";

import { useState } from "react";
import { useActionState } from "react";
import { loginAction } from "@/app/actions/auth";
import EmailStep from "./[login]/EmailStep";
import PasswordStep from "./[login]/PasswordStep";

type ActionResult = { error?: string };

export default function LoginForm({ next }: { next?: string }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  
  const [state, action, pending] = useActionState<ActionResult | undefined, FormData>(
    loginAction,
    undefined
  );

  const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const emailValue = formData.get("email") as string;
    
    if (emailValue) {
      setEmail(emailValue);
      setStep(2); // Lanjut ke step password
    }
  };

  return (
    // Background page dibuat agak gelap/krem agar border putih & shadow hitam menonjol
    <section className=" flex justify-start py-4 px-4">
      <div className="w-full p-8 bg-lime-500 border-2 border-gray-200 shadow-[8px_8px_0px_0px_#000000] rounded-[12px] transition-all duration-300">
        {step === 1 ? (
          <EmailStep onSubmit={handleEmailSubmit} initialEmail={email} />
        ) : (
          <PasswordStep
            action={action}
            pending={pending}
            state={state}
            email={email}
            next={next}
            onBack={() => setStep(1)}
          />
        )}
      </div>
    </section>
  );
}