import type { Metadata } from "next";
import JoseikinPage from "@/components/pages/JoseikinPage";

export const metadata: Metadata = { title: "助成金について" };

export default function Page() {
  return <JoseikinPage />;
}
