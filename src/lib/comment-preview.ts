export type CommentDraft = { name: string; body: string };
export type CommentErrors = Partial<Record<keyof CommentDraft, string>>;

const controlCharacters = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

export function validateCommentPreview(draft: CommentDraft) {
  const value = {
    name: draft.name.normalize("NFC").trim().replace(/\s+/g, " "),
    body: draft.body.normalize("NFC").replace(/\r\n?/g, "\n").trim(),
  };
  const errors: CommentErrors = {};

  if (value.name.length < 2 || value.name.length > 40 || controlCharacters.test(value.name)) {
    errors.name = "Enter a name between 2 and 40 characters.";
  }
  if (value.body.length < 15 || value.body.length > 1200 || controlCharacters.test(value.body)) {
    errors.body = "Write between 15 and 1,200 characters.";
  }

  return { value, errors };
}
