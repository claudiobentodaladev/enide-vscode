import { afrikaans } from "../../grammars/afrikaans";
import { catala } from "../../grammars/catala";
import { deutsch } from "../../grammars/deutsch";
import { english } from "../../grammars/english";
import { espanol } from "../../grammars/espanol";
import { francais } from "../../grammars/francais";
import { italiano } from "../../grammars/italiano";
import { kimbundu } from "../../grammars/kimbundu";
import { kriolu } from "../../grammars/kriolu";
import { lingala } from "../../grammars/lingala";
import { portugues } from "../../grammars/portugues";
import { shona } from "../../grammars/shona";
import { swahili } from "../../grammars/swahili";
import { yoruba } from "../../grammars/yoruba";
import { zulu } from "../../grammars/zulu";

/**
 * Keep in sync with `src/grammars/`.
 * The CLI builds this map by reading the folder; a bundled extension
 * cannot, so every grammar is imported explicitly.
 */
export default {
  afrikaans,
  catala,
  deutsch,
  english,
  espanol,
  francais,
  italiano,
  kimbundu,
  kriolu,
  lingala,
  portugues,
  shona,
  swahili,
  yoruba,
  zulu,
};
