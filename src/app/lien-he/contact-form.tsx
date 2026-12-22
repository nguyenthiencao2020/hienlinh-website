"use client";

import { useState, useTransition, type FormEvent } from "react";
import { submitContactMessage } from "./actions";
import { LetterSent } from "@/components/letter-sent";
import { INPUT_CLASS, SUBMIT_CLASS } from "@/lib/form-styles";

export function ContactForm() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  // Dùng onSubmit thay cho action để biểu mẫu không bị xóa trắng khi gửi lỗi.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const res = await submitContactMessage(formData);
      if (res.ok) {
        setResult("success");
      } else {
        setResult("error");
        setErrorMessage(res.error);
      }
    });
  }

  if (result === "success") {
    return (
      <LetterSent>Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.</LetterSent>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          name="full_name"
          required
          placeholder="Họ và tên *"
          className={INPUT_CLASS}
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Email *"
          className={INPUT_CLASS}
        />
      </div>
      <input
        name="subject"
        required
        placeholder="Tiêu đề *"
        className={INPUT_CLASS}
      />
      <textarea
        name="message"
        rows={6}
        required
        placeholder="Nội dung tin nhắn *"
        className={INPUT_CLASS}
      />
      {result === "error" && <p className="text-sm text-red-600">{errorMessage}</p>}
      <button
        type="submit"
        disabled={isPending}
        className={SUBMIT_CLASS}
      >
        {isPending ? "Đang gửi..." : "Gửi tin nhắn"}
      </button>
    </form>
  );
}
