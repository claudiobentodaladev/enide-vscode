import type { LanguageGrammar } from "../../";

export type Library = LanguageGrammar["library"];

export * from "./std.library";
export * from "./math.library";
export * from "./string.library";
export * from "./date.library";
export * from "./array.library";
export * from "./time.library"