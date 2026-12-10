import { openSync, readSync, closeSync } from "node:fs";
import { join } from "node:path";

export const resumeUrl = "/assets/documents/sayan-basu-resume.pdf";

export function hasResume() {
  try {
    const file = openSync(join(process.cwd(), "public", resumeUrl), "r");
    try {
      const signature = Buffer.alloc(5);
      return readSync(file, signature, 0, signature.length, 0) === 5 && signature.toString() === "%PDF-";
    } finally {
      closeSync(file);
    }
  } catch {
    return false;
  }
}
