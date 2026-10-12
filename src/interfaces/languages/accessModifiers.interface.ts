import type { DocStructure } from "../../interfaces";

export interface accessModifiers {
  __public: DocStructure;
  __private: DocStructure;
  __protected: DocStructure;
  __static: DocStructure;
  __readonly: DocStructure;
}
