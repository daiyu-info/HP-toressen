import type { Metadata } from "next";
import MoushikomiPage from "@/components/pages/MoushikomiPage";

export const metadata: Metadata = { title: "受講申込書" };

export default function Page() {
  return <MoushikomiPage />;
}
