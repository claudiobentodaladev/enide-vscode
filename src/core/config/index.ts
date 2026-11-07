export const config = {
  version: "1.11.0",
  name: "enide",
  unicode: {
    "UTF-8": "utf-8",
  },
  includes: {
    main: "include",
    extension: {
      file: "nd",
      language: "lang",
      externalLanguage: "elang",
      library: "lib",
    },
  },
  dataStructure: {
    variable: "variable",
    array: "array",
    object: "object",
    objectArray: "objectArray",
    attribute: "attribute",
  },
  methods: {
    method: "method",
    sentence: "sentence",
    instruction: "instruction",
    declaration: "declaration",
  },
};

export default config;
