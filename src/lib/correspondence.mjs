export const letterLimits = { name: 80, email: 254, subject: 110, message: 1800 };

export function validateLetter(values) {
  const letter = {
    name: values.name.trim(),
    email: values.email.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };
  const errors = {};
  if (!letter.name) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(letter.email)) errors.email = "Enter a valid email address.";
  if (!letter.subject) errors.subject = "Enter a subject.";
  if (!letter.message) errors.message = "Write a message.";
  for (const field of ["name", "email", "subject"]) {
    if (/[\r\n]/.test(letter[field])) errors[field] = "Keep this field on one line.";
  }
  for (const field of Object.keys(letterLimits)) {
    if (letter[field].length > letterLimits[field]) {
      errors[field] = `Use ${letterLimits[field]} characters or fewer.`;
    }
  }
  return { letter, errors };
}

export function prepareMailDraft(recipient, letter) {
  const body = `From: ${letter.name} <${letter.email}>\n\n${letter.message}`.replace(/\r\n|\n|\r/g, "\r\n");
  return {
    body,
    href: `mailto:${recipient}?subject=${encodeURIComponent(letter.subject)}&body=${encodeURIComponent(body)}`,
  };
}
