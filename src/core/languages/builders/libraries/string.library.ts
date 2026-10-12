import type { Library } from ".";
import { normEntry, capEntry } from "../../../../utils/languages/transforms";

export function mapString(string: Library["__string"]) {
  return {
    main: normEntry(string.main),
    __length: capEntry(string.__length),
    __toUpperCase: capEntry(string.__toUpperCase),
    __toLowerCase: capEntry(string.__toLowerCase),
    __include: capEntry(string.__include),
    __repeat: capEntry(string.__repeat),
  };
}
