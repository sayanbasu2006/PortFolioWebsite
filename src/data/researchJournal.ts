import { cardioEvaluation } from "./researchEvaluation";
export const researchJournal = [
  {id:"selection",date:"2026-11-23",label:"23 November 2026",title:"Selection for cardiovascular research",category:"Research distinction",body:"Selected for research work focused on heart disease prediction at the Indian Council of Medical Research. This is a selection milestone, not a published article or endorsement of CardioLens AI."},
  {id:"evaluation",date:"2026-11-17",label:"17 November 2026",title:"Reserved holdout evaluation",category:"Model development",body:`Saved model version ${cardioEvaluation.version} is calibrated out-of-fold voting. On 61 held-out records, accuracy was 80.33% and ROC-AUC was 0.8918. These are research evaluation results; the enriched data includes a generated visceral-fat index.`},
  {id:"sepsis",date:"2025-09",label:"September 2025",title:"Exploring early sepsis risk",category:"Healthcare AI project",body:"The Sepsis Early Warning RAG Assistant explored NEWS2, qSOFA, SIRS and retrieval-augmented generation within a research interface. The prototype has not been clinically validated."},
] as const;
