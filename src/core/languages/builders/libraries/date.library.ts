import type { Library } from ".";
import { normEntry, capEntry } from "../../../../utils/languages/transforms";

export function mapDate(date: Library["__date"]) {
  return {
    main: normEntry(date.main),
    __now: capEntry(date.__now),
    __year: capEntry(date.__year),
    __month: capEntry(date.__month),
    __dayMonth: capEntry(date.__dayMonth),
    __dayWeek: capEntry(date.__dayWeek),
    __hour: capEntry(date.__hour),
    __minute: capEntry(date.__minute),
    __second: capEntry(date.__second),
    __milliseconds: capEntry(date.__milliseconds),
  };
}
