import config from "../core/config";

export const ENIDE_LANGUAGE_ID = "enide";

export const EXTENSION = {
  externalLang: config.includes.extension.externalLanguage,
  language: config.includes.extension.language,
  file: config.includes.extension.file,
  library: config.includes.extension.library,
};
