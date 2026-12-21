import type { Metadata } from "next";
import TeacherPage from "@/components/pages/TeacherPage";

export const metadata: Metadata = { title: "講師紹介" };

export default function Page() {
  return <TeacherPage />;
}
