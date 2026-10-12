import type {
  ErrorStructure,
  ErrorLabels,
  DocStructure,
} from "../../interfaces";

export function DocStr(main: string, __description: string): DocStructure {
  return { main, __description };
}

export function errorStr(tag: string, message: string): ErrorStructure {
  return { tag, message };
}

export function errorLabel(
  message: string,
  value: string,
  variable: string,
  property: string,
  object: string,
  expected: string,
  received: string,
  constAssignment: string,
  duplicateParam: string,
  hint: string,
  invalidToken: string,
  stackOverflow: string,
  token: string,
  unexpectedEnd: string,
): ErrorLabels {
  return {
    message,
    value,
    expected,
    object,
    property,
    variable,
    received,
    constAssignment,
    duplicateParam,
    hint,
    invalidToken,
    stackOverflow,
    token,
    unexpectedEnd,
  };
}
