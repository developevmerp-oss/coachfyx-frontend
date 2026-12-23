import React from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="admin-panel w-full min-h-screen bg-[#f8f7f2]">{children}</div>;
}

