import type { Metadata } from "next";
import { ResumePage } from "@/components/resume/ResumePage/ResumePage";
import { Footer } from "@/components/layout/Footer";
import { createMetadata } from "@/lib/metadata";
import { resume } from "@/content/resume";

export const metadata: Metadata = createMetadata({
  title: "Resume",
  description: resume.summary,
  path: "/resume",
});

export default function ResumeRoute() {
  return (
    <>
      <main id="main-content">
        <ResumePage />
      </main>
      <Footer />
    </>
  );
}
