import { splitWithDelimiters } from "./splitWithDelimiters";
import { Include } from "./include.regEx.js";
import { list } from "../../languages/language-list";
import { Grammer } from "../../languages/grammar.js";
import { norm } from "../../languages/utils/cases.string.js";
import { EXTENSION } from "../../../../constants";

export function getLanguage(EnideCode: string): string {
  let Language: string = "";

  splitWithDelimiters(EnideCode).forEach((Code) => {
    const instruction = Code.match(Include);
    if (
      instruction?.groups &&
      instruction.groups.extension === EXTENSION.language &&
      list.includes(norm(instruction.groups.parameter, true)) &&
      instruction.groups.method.toLocaleLowerCase() ===
        Grammer(norm(instruction.groups.parameter, true))?.include.main
    ) {
      Language = norm(instruction.groups.parameter, true);
    }
  });

  return Language;
}
