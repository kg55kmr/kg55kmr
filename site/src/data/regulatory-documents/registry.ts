// Реєстр нормативних документів: типи, обчислення id та перевірки.
// Усі перевірки (дублі id і url, форма url, формат дати, номер латиницею) виконуються в типах:
// помилка видна в редакторі й під час компіляції. У рантаймі лише Map для пошуку запису за id.
//
// Запис документа має лише чистий url (без #, ? та кінцевого /).
// hash і примітка вказуються там, де на документ посилаються за id: DocRef.

export type DocDate = `${number}.${number}.${number}`;

export const docTypes = [
  "Конституція",
  "Кодекс",
  "Закон",
  "Указ",
  "Постанова",
  "Розпорядження",
  "Наказ",
  "Лист",
] as const;

export type DocType = (typeof docTypes)[number];

export const ministries = [
  "МОН",
  "МОНМС",
  "Міносвіти",
  "МОЗ",
  "МВС",
  "МНС",
  "Мінекономіки",
  "Мінагрополітики",
  "Мінсоцполітики",
  "Мінпаливенерго",
  "Держнаглядохоронпраці",
] as const;

type Ministry = (typeof ministries)[number];

type Allowed = {
  Конституція: "ВРУ";
  Кодекс: "ВРУ";
  Закон: "ВРУ";
  Указ: "Президент";
  Постанова: "ВРУ" | "КМУ";
  Розпорядження: "КМУ";
  Наказ: Ministry;
  Лист: Ministry;
};

export type DocRecord = {
  [T in DocType]: {
    type: T;
    issuer: Allowed[T];
    number: string;
    date: DocDate;
    title: string;
    url: `https://${string}`;
    hash?: string;
  };
}[DocType];

export type IdOf<R extends DocRecord> = R extends DocRecord
  ? `${R["type"]}-${R["issuer"]}-${R["date"]}-${R["number"]}`
  : never;

export const makeId = <const R extends DocRecord>(r: R): IdOf<R> =>
  `${r.type}-${r.issuer}-${r.date}-${r.number}` as IdOf<R>;

// --- перевірки в типах ---
type NumChar =
  | "0"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6"
  | "7"
  | "8"
  | "9"
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "I"
  | "J"
  | "K"
  | "L"
  | "M"
  | "N"
  | "O"
  | "P"
  | "Q"
  | "R"
  | "S"
  | "T"
  | "U"
  | "V"
  | "W"
  | "X"
  | "Y"
  | "Z"
  | "a"
  | "b"
  | "c"
  | "d"
  | "e"
  | "f"
  | "g"
  | "h"
  | "i"
  | "j"
  | "k"
  | "l"
  | "m"
  | "n"
  | "o"
  | "p"
  | "q"
  | "r"
  | "s"
  | "t"
  | "u"
  | "v"
  | "w"
  | "x"
  | "y"
  | "z"
  | "/"
  | "-"
  | ".";

type Strip<S extends string> = S extends `${infer A}-р`
  ? A
  : S extends `${infer A}-ВР`
    ? A
    : S;

type Strip2<S extends string> = S extends `${infer A}к/${infer B}`
  ? `${A}/${B}`
  : S;

type Ascii<S extends string> = S extends ""
  ? true
  : S extends `${infer C}${infer Rest}`
    ? C extends NumChar
      ? Ascii<Rest>
      : false
    : false;

type BadNum<R extends readonly DocRecord[]> = {
  [K in keyof R]: Ascii<Strip2<Strip<R[K]["number"]>>> extends true
    ? never
    : `Номер не латиницею: ${R[K]["number"]}`;
}[number];

type BadUrl<R extends readonly DocRecord[]> = {
  [K in keyof R]: R[K]["url"] extends
    `${string}#${string}` | `${string}?${string}` | `${string}/`
    ? `Нестандартний url (hash виносити в поле hash): ${R[K]["url"]}`
    : never;
}[number];

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";

type DateOk<S extends string> =
  S extends `${infer D1}${infer D2}.${infer M1}${infer M2}.${infer Y1}${infer Y2}${infer Y3}${infer Y4}`
    ? [[D1, D2], [M1, M2], [Y1, Y2, Y3, Y4]] extends [
        ["0", Exclude<Digit, "0">] | ["1" | "2", Digit] | ["3", "0" | "1"],
        ["0", Exclude<Digit, "0">] | ["1", "0" | "1" | "2"],
        ["1" | "2", Digit, Digit, Digit],
      ]
      ? true
      : false
    : false;
type BadDate<R extends readonly DocRecord[]> = {
  [K in keyof R]: DateOk<R[K]["date"]> extends true
    ? never
    : `Дата має бути ДД.ММ.РРРР: ${R[K]["date"]}`;
}[number];

type Dups<
  T extends readonly DocRecord[],
  K extends "id" | "url",
  Seen = never,
> = T extends readonly [
  infer H extends DocRecord,
  ...infer Rest extends readonly DocRecord[],
]
  ? (K extends "id" ? IdOf<H> : H["url"]) extends Seen
    ? K extends "id"
      ? `Дубль id: ${IdOf<H>}`
      : `Дубль url: ${H["url"]}`
    : Dups<Rest, K, Seen | (K extends "id" ? IdOf<H> : H["url"])>
  : never;
type Problems<R extends readonly DocRecord[]> =
  Dups<R, "id"> | Dups<R, "url"> | BadUrl<R> | BadNum<R> | BadDate<R>;
type Check<R extends readonly DocRecord[]> = [Problems<R>] extends [never]
  ? R
  : { error: Problems<R> };

export function defineDocs<const R extends readonly DocRecord[]>(
  list: R & Check<R>,
): R {
  return list;
}

export const registryOf = <const R extends readonly DocRecord[]>(list: R) =>
  new Map(list.map((r) => [makeId(r), r])) as unknown as ReadonlyMap<
    IdOf<R[number]>,
    R[number]
  >;

// посилання з розділу: або id, або id + hash/примітка
export type DocRef<Id extends string = string> =
  Id | { id: Id; hash?: string; note?: string };

export type Section<Id extends string = string> = {
  section: string;
  items: readonly DocRef<Id>[];
};

export const hrefOf = (url: string, hash?: string) =>
  hash ? `${url}#${hash}` : url;

// Зводить обидві форми посилання ("id" або { id, hash?, note? }) до однієї.

export type NormRef<Id extends string = string> = {
  id: Id;
  hash?: string;
  note?: string;
};

export const toRef = <Id extends string>(r: DocRef<Id>): NormRef<Id> =>
  typeof r === "string" ? { id: r } : r;

// Знаходить запис і складає готове посилання. id уже перевірено типами,
// тож запис у реєстрі завжди є (за умови, що розділ типізовано як Section<DocumentId>).
export function resolveRef<Id extends string, Rec extends { url: string }>(
  registry: ReadonlyMap<Id, Rec>,
  r: DocRef<NoInfer<Id>>,
) {
  const { id, hash, note } = toRef(r);
  const record = registry.get(id) as Rec;
  return { id, record, href: hrefOf(record.url, hash), note };
}

// Як у назві документа пишеться орган. За потреби змініть значення (наприклад, "МОН" на "МОН України").
export const issuerNames: Record<DocRecord["issuer"], string> = {
  ВРУ: "Верховної Ради України",
  КМУ: "Кабінету Міністрів України",
  Президент: "Президента України",
  МОН: "МОН",
  МОНМС: "МОНМС",
  Міносвіти: "Міносвіти",
  МОЗ: "МОЗ",
  МВС: "МВС",
  МНС: "МНС",
  Мінекономіки: "Мінекономіки",
  Мінагрополітики: "Мінагрополітики",
  Мінсоцполітики: "Мінсоцполітики",
  Мінпаливенерго: "Мінпаливенерго",
  Держнаглядохоронпраці: "Держнаглядохоронпраці",
};

// Повна назва для відвідувача, наприклад:
// «Наказ МОН від 28.12.2019 № 1646 «Деякі питання організації...»» або «Закон України від 05.09.2017 № 2145-VIII «Про освіту»».
export function labelOf(r: DocRecord): string {
  const head =
    r.type === "Закон"
      ? "Закон України"
      : r.type === "Указ"
        ? "Указ Президента України"
        : r.type === "Конституція"
          ? "Конституція України"
          : `${r.type} ${issuerNames[r.issuer]}`;
  return `${head} від ${r.date} № ${r.number} «${r.title}»`;
}
