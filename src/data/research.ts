import { cardioEvaluation } from "./researchEvaluation";
export const research = {
  distinction: { institution: "Indian Council of Medical Research", abbreviation: "ICMR", status: "Selected for research work", focus: "Heart Disease Prediction Using Machine Learning", description: "Selected for research on the use of machine learning in cardiovascular risk prediction." },
  objective: "Investigate the application of machine learning to cardiovascular risk assessment using structured clinical measurements.",
  method: "The current saved model is calibrated out-of-fold voting, combining calibrated logistic regression, random forest and gradient boosting. Seven candidates were compared using nested stratified development folds; preprocessing, parameter selection and calibration stayed within the training folds before the selected model was evaluated on a reserved holdout.",
  provenance: "The current training data contains the original 13 source features plus a generated visceral-fat example index. The generated index is not a patient-measured feature and does not establish the clinical value of visceral fat.",
  capabilities: ["Individual risk assessment","Batch assessments","Clinical data uploads","Measurement history","Feature contribution analysis","Model evaluation","PDF report generation"],
  future: ["Larger and more diverse observed clinical datasets","External validation","Improved calibration and explainability","Investigation of genuinely measured visceral-fat indices","Evaluation of alternative classification approaches"],
  pipeline: [
    { title:"Prepare", label:"Clinical data", detail:"Validate the 14-feature schema, remove exact duplicate records, and separate the source data into 241 development and 61 held-out records." },
    { title:"Compare", label:"Candidate models", detail:"Compare seven candidate methods using four outer stratified folds and three inner folds for parameter selection by Brier loss." },
    { title:"Select", label:"Calibrated voting", detail:"Use out-of-fold predictions to select and weight calibrated logistic regression, random forest and gradient boosting; fit the selected method on development data." },
    { title:"Evaluate", label:"Reserved holdout", detail:"Evaluate the selected model on 61 reserved records. The aggregate ROC, precision–recall and calibration curves below come from the saved evaluation artifact." },
  ],
  publications: [] as { title:string; citation:string; href?: string }[],
  evaluation: cardioEvaluation,
};
