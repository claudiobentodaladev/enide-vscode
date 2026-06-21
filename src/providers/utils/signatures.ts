import * as vscode from "vscode";

interface SigDef {
  label: string;
  params: Array<{ label: string; doc: string }>;
  doc: string;
}

const SIGNATURES: SigDef[] = [
  {
    label: "escreva(...valores)",
    doc: "Imprime um ou mais valores no ecrã.",
    params: [
      {
        label: "...valores",
        doc: "Valores a imprimir, separados por vírgula.",
      },
    ],
  },
  {
    label: "leia(tipo, variável)",
    doc: "Lê um valor da entrada e guarda na variável.",
    params: [
      { label: "tipo", doc: "Tipo do valor esperado (ex: `número`, `texto`)." },
      { label: "variável", doc: "Variável onde guardar o valor lido." },
    ],
  },
  {
    label: "retornar(valor)",
    doc: "Retorna um valor da função actual.",
    params: [{ label: "valor", doc: "Expressão a retornar." }],
  },
  {
    label: "Raiz(número)",
    doc: "Raiz quadrada de `número`.",
    params: [{ label: "número", doc: "Número não-negativo." }],
  },
  {
    label: "Potência(base, expoente)",
    doc: "Calcula `base` elevado a `expoente`.",
    params: [
      { label: "base", doc: "Valor base." },
      { label: "expoente", doc: "Valor do expoente." },
    ],
  },
  {
    label: "Arredondar(número)",
    doc: "Arredonda ao inteiro mais próximo.",
    params: [{ label: "número", doc: "Número decimal a arredondar." }],
  },
  {
    label: "Maximo(a, b)",
    doc: "Retorna o maior entre `a` e `b`.",
    params: [
      { label: "a", doc: "Primeiro número." },
      { label: "b", doc: "Segundo número." },
    ],
  },
  {
    label: "Minimo(a, b)",
    doc: "Retorna o menor entre `a` e `b`.",
    params: [
      { label: "a", doc: "Primeiro número." },
      { label: "b", doc: "Segundo número." },
    ],
  },
  {
    label: "Tamanho(str)",
    doc: "Comprimento da string `str`.",
    params: [{ label: "str", doc: "String cujo tamanho se quer." }],
  },
  {
    label: "Maiúsculo(str)",
    doc: "Converte `str` para maiúsculas.",
    params: [{ label: "str", doc: "Texto a converter." }],
  },
  {
    label: "Minúsculo(str)",
    doc: "Converte `str` para minúsculas.",
    params: [{ label: "str", doc: "Texto a converter." }],
  },
  {
    label: "Incluí(str, sub)",
    doc: "Verifica se `str` contém `sub`.",
    params: [
      { label: "str", doc: "Texto principal." },
      { label: "sub", doc: "Substring a procurar." },
    ],
  },
  {
    label: "Repetir(str, n)",
    doc: "Repete `str` exactamente `n` vezes.",
    params: [
      { label: "str", doc: "Texto a repetir." },
      { label: "n", doc: "Número de repetições." },
    ],
  },
];

export const SIG_INDEX = new Map<string, vscode.SignatureInformation>(
  SIGNATURES.map((s) => {
    const si = new vscode.SignatureInformation(
      s.label,
      new vscode.MarkdownString(s.doc),
    );
    si.parameters = s.params.map(
      (p) =>
        new vscode.ParameterInformation(
          p.label,
          new vscode.MarkdownString(p.doc),
        ),
    );
    return [s.label.split("(")[0], si];
  }),
);
