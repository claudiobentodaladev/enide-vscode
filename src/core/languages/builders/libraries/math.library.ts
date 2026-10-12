import type { Library } from ".";
import {
  normEntry,
  capEntry,
  upEntry,
} from "../../../../utils/languages/transforms";

export function mapMath(math: Library["__math"]) {
  return {
    main: normEntry(math.main),
    __pi: upEntry(math.__pi),
    __sqrt: capEntry(math.__sqrt),
    __pow: capEntry(math.__pow),
    __round: capEntry(math.__round),
    __random: capEntry(math.__random),
    __max: capEntry(math.__max),
    __min: capEntry(math.__min),
    __isNumber: capEntry(math.__isNumber),
    __isInteger: capEntry(math.__isInteger),
    __isFloat: capEntry(math.__isFloat),
    __cos: capEntry(math.__cos),
    __sin: capEntry(math.__sin),
    __tan: capEntry(math.__tan),
  };
}
