export type LetterField = "name" | "email" | "subject" | "message";
export type LetterValues = Record<LetterField, string>;
export type LetterErrors = Partial<Record<LetterField, string>>;

export const letterLimits: Record<LetterField, number>;
export function validateLetter(values: LetterValues): { letter: LetterValues; errors: LetterErrors };
export function prepareMailDraft(recipient: string, letter: LetterValues): { body: string; href: string };
