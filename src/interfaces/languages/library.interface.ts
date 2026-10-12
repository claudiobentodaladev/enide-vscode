import type {
  MathGrammar,
  StringGrammar,
  DateGrammar,
  StandardGrammar,
  ArrayGrammar,
  TimeGrammar,
} from "./libraries";

export interface LibraryGrammar {
  __standard: StandardGrammar;
  __math: MathGrammar;
  __string: StringGrammar;
  __date: DateGrammar;
  __array: ArrayGrammar;
  __time: TimeGrammar;
}
