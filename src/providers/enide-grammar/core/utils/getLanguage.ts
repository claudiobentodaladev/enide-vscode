import { splitWithDelimiters } from "./splitWithDelimiters.js";
import { Include } from "../../lexer/regEx/include.regEx.js";
import config from "../../config/config.json" with { type: "json" };
import list from "../../languages/language-list.json" with { type: "json" };
import { Grammer } from "../../languages/grammar.js";
import { norm } from "../../languages/utils/cases.string.js";

export async function getLanguage(EnideCode: string) {
  let Language: string = "";

  splitWithDelimiters(EnideCode).forEach((Code) => {
    const instrucion = Code.match(Include);
    if (
      Include.test(Code) &&
      instrucion?.groups &&
      instrucion.groups.extension === config.includes.extension.language &&
      list.languages.includes(norm(instrucion.groups.parameter, true)) &&
      instrucion?.groups.method.toLocaleLowerCase() ===
        Grammer(norm(instrucion.groups.parameter, true))?.include.main
    ) {
      Language = norm(instrucion.groups.parameter, true);
    }
  });

  if (!Language) {
    throw new SyntaxError("No language included or not exist!");
  }

  return Language;
}
