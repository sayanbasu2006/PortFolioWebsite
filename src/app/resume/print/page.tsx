import { redirect } from "next/navigation";
import { hasResume, resumeUrl } from "@/lib/resume";

export default function PrintResume() {
  redirect(hasResume() ? resumeUrl : "/resume");
}
