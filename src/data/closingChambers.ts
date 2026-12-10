export const emailAddress = "sayanbasu2006@gmail.com";

export const contactLinks = [
  { label: "Email", href: `mailto:${emailAddress}` },
  { label: "LinkedIn", href: "https://linkedin.com/in/sayan-basu-310a4a376" },
  { label: "GitHub", href: "https://github.com/sayanbasu2006" },
  { label: "Instagram", href: "https://instagram.com/sayanbasu2006" },
] as const;

export const principles = [
  { latin: "Ingenium", english: "Intellect", detail: "Stay curious, think analytically and find out how things work." },
  { latin: "Disciplina", english: "Discipline", detail: "Practise consistently, improve technique and commit to long-term goals." },
  { latin: "Ambitio", english: "Ambition", detail: "Pursue meaningful work in engineering, research and personal development." },
] as const;

type PersonalPhoto = { src: `/assets/personal/${string}`; alt: string; caption: string };
export const personalPhotos: readonly PersonalPhoto[] = [];
