import { KwDef } from "../interfaces/keywordDef.interface";
import { LanguageGrammar } from "../../interfaces";

import { ACCESS_MODIFIERS } from "../itens/acessModifiers.item";
import { BUILTINS } from "../itens/builtins.item";
import { SENTENCES } from "../itens/sentences.tem";
import { SPECIAL_VALUES } from "../itens/specialValues.item";
import { TYPES } from "../itens/types.item";
import { WORDS } from "../itens/words.item";
import { DATE_LIB } from "../itens/libraries/date.lib";
import { MATH_LIB } from "../itens/libraries/math.lib";
import { STANDARD_LIB } from "../itens/libraries/standard.lib";
import { STRING_LIB } from "../itens/libraries/string.lib";
import { ARRAY_LIB } from "../itens/libraries/array.lib";
import { TIME_LIB } from "../itens/libraries/time.lib";

/** Language words (no `#include` lines). The first entry wins when two share a label. */
export const LANGUAGE_ITEMS = (Grammar: LanguageGrammar | undefined): KwDef[] => [
  ...TYPES(Grammar),
  ...SENTENCES(Grammar),
  ...BUILTINS(Grammar),
  ...SPECIAL_VALUES(Grammar),
  ...WORDS(Grammar),
  ...ACCESS_MODIFIERS(Grammar),
  ...STANDARD_LIB(Grammar),
  ...MATH_LIB(Grammar),
  ...STRING_LIB(Grammar),
  ...DATE_LIB(Grammar),
  ...ARRAY_LIB(Grammar),
  ...TIME_LIB(Grammar),
];
