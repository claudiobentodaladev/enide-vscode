import {
  mapArray,
  mapDate,
  mapMath,
  mapStd,
  mapString,
  mapTime,
  type Library,
} from "./libraries";

export function mapLibrary(library: Library) {
  return {
    __standard: mapStd(library.__standard),
    __math: mapMath(library.__math),
    __string: mapString(library.__string),
    __date: mapDate(library.__date),
    __array: mapArray(library.__array),
    __time: mapTime(library.__time),
  };
}
