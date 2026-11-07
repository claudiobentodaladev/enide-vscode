type DocLike = { main: string; __description: string };

const coerce = (entry: DocLike | undefined): DocLike => ({
  main: entry?.main ?? "",
  __description: entry?.__description ?? "",
});

export function mapCommands(commands: Record<string, any> = {}) {
  return {
    __about: coerce(commands.__about),
    __help: coerce(commands.__help),
    __version: coerce(commands.__version),
    __documentation: coerce(commands.__documentation),
    __languages: coerce(commands.__languages),
    __grammar: coerce(commands.__grammar),
  };
}

export function mapLibrary(library: Record<string, any> = {}) {
  return {
    __standard: mapLibrarySection(library.__standard),
    __math: mapLibrarySection(library.__math),
    __string: mapLibrarySection(library.__string),
    __date: mapLibrarySection(library.__date),
    __array: mapLibrarySection(library.__array),
    __time: mapLibrarySection(library.__time),
  };
}

function mapLibrarySection(section: Record<string, any> = {}) {
  return {
    main: coerce(section.main),
    __isarray: coerce(section.__isarray),
    __isobject: coerce(section.__isobject),
    __typeof: coerce(section.__typeof),
    __parse: coerce(section.__parse),
    __pi: coerce(section.__pi),
    __sqrt: coerce(section.__sqrt),
    __pow: coerce(section.__pow),
    __round: coerce(section.__round),
    __random: coerce(section.__random),
    __max: coerce(section.__max),
    __min: coerce(section.__min),
    __isNumber: coerce(section.__isNumber),
    __isInteger: coerce(section.__isInteger),
    __isFloat: coerce(section.__isFloat),
    __cos: coerce(section.__cos),
    __sin: coerce(section.__sin),
    __tan: coerce(section.__tan),
    __length: coerce(section.__length),
    __toUpperCase: coerce(section.__toUpperCase),
    __toLowerCase: coerce(section.__toLowerCase),
    __include: coerce(section.__include),
    __repeat: coerce(section.__repeat),
    __now: coerce(section.__now),
    __year: coerce(section.__year),
    __month: coerce(section.__month),
    __dayMonth: coerce(section.__dayMonth),
    __dayWeek: coerce(section.__dayWeek),
    __hour: coerce(section.__hour),
    __minute: coerce(section.__minute),
    __second: coerce(section.__second),
    __milliseconds: coerce(section.__milliseconds),
    __addStart: coerce(section.__addStart),
    __addEnd: coerce(section.__addEnd),
    __join: coerce(section.__join),
    __timeOut: coerce(section.__timeOut),
    __timeInterval: coerce(section.__timeInterval),
  };
}

export function mapMethods(methods: Record<string, any> = {}) {
  return {
    method: {
      __print: coerce(methods.method?.__print),
      __clear: coerce(methods.method?.__clear),
      __scan: coerce(methods.method?.__scan),
      __return: coerce(methods.method?.__return),
      __break: coerce(methods.method?.__break),
      __continue: coerce(methods.method?.__continue),
    },
    sentences: {
      __function: coerce(methods.sentences?.__function),
      __if: coerce(methods.sentences?.__if),
      __else: coerce(methods.sentences?.__else),
      __while: coerce(methods.sentences?.__while),
      __for: coerce(methods.sentences?.__for),
      __switch: coerce(methods.sentences?.__switch),
      __case: coerce(methods.sentences?.__case),
      __default: coerce(methods.sentences?.__default),
      __try: coerce(methods.sentences?.__try),
      __catch: coerce(methods.sentences?.__catch),
      __finally: coerce(methods.sentences?.__finally),
      __class: coerce(methods.sentences?.__class),
      __constructor: coerce(methods.sentences?.__constructor),
    },
  };
}

export function mapErrors(errors: Record<string, any> = {}) {
  return {
    main: errors.main ?? { tag: "ERROR", message: "Error" },
    __labels: errors.__labels ?? {},
    __TypeError: errors.__TypeError ?? {
      tag: "TYPE_ERROR",
      message: "Type error",
    },
    __InitError: errors.__InitError ?? {
      tag: "INIT_ERROR",
      message: "Initialization error",
    },
    __ReferenceError: errors.__ReferenceError ?? {
      tag: "REFERENCE_ERROR",
      message: "Reference error",
    },
    __SyntaxError: errors.__SyntaxError ?? {
      tag: "SYNTAX_ERROR",
      message: "Syntax error",
    },
    __RangeError: errors.__RangeError ?? {
      tag: "RANGE_ERROR",
      message: "Range error",
    },
    __URIError: errors.__URIError ?? { tag: "URI_ERROR", message: "URI error" },
    __EvalError: errors.__EvalError ?? {
      tag: "EVAL_ERROR",
      message: "Evaluation error",
    },
    __UNKNOWN_ERROR: errors.__UNKNOWN_ERROR ?? {
      tag: "UNKNOWN_ERROR",
      message: "Unknown error",
    },
  };
}

export function mapExemples(examples: Record<string, any> = {}) {
  return {
    __number: Array.isArray(examples.__number) ? examples.__number : ["number"],
    __string: Array.isArray(examples.__string) ? examples.__string : ["string"],
    __boolean: Array.isArray(examples.__boolean)
      ? examples.__boolean
      : ["bool"],
    __object: Array.isArray(examples.__object) ? examples.__object : ["object"],
    __array: Array.isArray(examples.__array) ? examples.__array : ["array"],
    __function: Array.isArray(examples.__function)
      ? examples.__function
      : ["function"],
  };
}

export function mapTypes(types: Record<string, any> = {}) {
  return {
    __number: coerce(types.__number),
    __string: coerce(types.__string),
    __boolean: coerce(types.__boolean),
    __object: coerce(types.__object),
    __void: coerce(types.__void),
    __array: coerce(types.__array),
  };
}

export function mapWords(words: Record<string, any> = {}) {
  return {
    __new: coerce(words.__new),
    __extends: coerce(words.__extends),
    __this: coerce(words.__this),
  };
}

export function mapSpecialValues(specialValues: Record<string, any> = {}) {
  return {
    __true: coerce(specialValues.__true),
    __false: coerce(specialValues.__false),
    __null: coerce(specialValues.__null),
  };
}

export function mapAccessModifiers(modifiers: Record<string, any> = {}) {
  return {
    __private: coerce(modifiers.__private),
    __public: coerce(modifiers.__public),
    __protected: coerce(modifiers.__protected),
    __readonly: coerce(modifiers.__readonly),
    __static: coerce(modifiers.__static),
  };
}
