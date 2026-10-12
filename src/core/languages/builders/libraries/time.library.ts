import type { Library } from ".";
import { normEntry, capEntry } from "../../../../utils/languages/transforms";

export function mapTime(time: Library["__time"]) {
  return {
    main: normEntry(time.main),
    __timeOut: capEntry(time.__timeOut),
    __timeInterval: capEntry(time.__timeInterval),
  };
}
