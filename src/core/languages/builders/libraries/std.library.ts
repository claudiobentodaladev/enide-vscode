import type { Library } from ".";
import { normEntry, capEntry } from "../../../../utils/languages/transforms";

export function mapStd(std: Library["__standard"]) {
  return {
    main: normEntry(std.main),
    __isarray: capEntry(std.__isarray),
    __isobject: capEntry(std.__isobject),
    __typeof: capEntry(std.__typeof),
    __parse: capEntry(std.__parse),
  };
}
