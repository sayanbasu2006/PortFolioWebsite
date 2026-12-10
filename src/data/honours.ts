export type Certificate = {
  source: `/assets/certificates/${string}`;
  preview?: `/assets/certificates/${string}`;
  kind: "image" | "pdf";
  title: string;
};

export type Honour = {
  id: string;
  category: string;
  title: string;
  detail: string;
  certificates?: readonly Certificate[];
};

export const researchHonour: Honour = {
  id: "icmr-selection",
  category: "Research selection",
  title: "Indian Council of Medical Research",
  detail: "Selected for research work focused on heart disease prediction using machine learning.",
};

export const honours: readonly Honour[] = [
  {
    id: "google-agents",
    category: "Course certification",
    title: "Google AI Agent course",
    detail: "Completed coursework in building and testing conversational agents.",
  },
  {
    id: "nptel",
    category: "Academic certifications",
    title: "NPTEL",
    detail: "Earned three NPTEL certifications.",
  },
  {
    id: "hackathons",
    category: "Participation certificates",
    title: "Hackathons",
    detail: "Participated in hackathons and received participation certificates.",
  },
  {
    id: "competitive-programming",
    category: "Contest participation",
    title: "Competitive programming",
    detail: "Practises algorithmic problem solving and competes on LeetCode and Codeforces.",
  },
];

export const honourChronicle = [
  {
    date: "2026-11-23",
    label: "23 November 2026",
    title: "Selected for ICMR research work",
    detail: researchHonour.detail,
  },
] as const;
