export function DocStr(main: string, __description: string) {
  return { main, __description };
}

export function errorStr(tag: string, message: string) {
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
) {
  return {
    message,
    value,
    variable,
    property,
    object,
    expected,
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
