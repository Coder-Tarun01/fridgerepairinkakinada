import type { Metadata } from "next";
import { BlogAdminClient } from "@/components/BlogAdminClient";

export const metadata: Metadata = {
  title: { absolute: "Blog Admin | Kakinada Fridge Care" },
  robots: {
    index: false,
    follow: false,
  },
};

export default function BlogAdminPage() {
  return (
    <section className="min-h-[70vh] bg-[#F8FAFC] py-6 sm:py-10">
      <BlogAdminClient />
    </section>
  );
}
