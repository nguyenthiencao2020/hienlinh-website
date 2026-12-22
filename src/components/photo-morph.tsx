import { ViewTransition, type ReactNode } from "react";

// Ảnh trên thẻ và ảnh hero trang chi tiết mang cùng tên thì khi chuyển trang,
// ảnh "bay" từ thẻ sang hero. Tên phải là duy nhất trên mỗi trang.
export function PhotoMorph({ name, children }: { name?: string; children: ReactNode }) {
  if (!name) return children;
  return (
    <ViewTransition name={name} share="photo-morph" default="none">
      {children}
    </ViewTransition>
  );
}
