import type { Library } from ".";
import { normEntry, capEntry } from "../../../../utils/languages/transforms";

export function mapArray(array: Library["__array"]) {
  return {
    main: normEntry(array.main),
    __length: capEntry(array.__length),
    __join: capEntry(array.__join),
    __addStart: capEntry(array.__addStart),
    __addEnd: capEntry(array.__addEnd),
  };
}
