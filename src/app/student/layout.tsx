import React from "react";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="student-panel w-full min-h-screen bg-[#f8f7f2]">{children}</div>;
}

