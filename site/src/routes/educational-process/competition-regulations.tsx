import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "~/components/link";

export const Route = createFileRoute(
  "/educational-process/competition-regulations",
)({
  component: RouteComponent,
  staticData: {
    title: "Положення конкурсів",
  },
});

const art = {
  science: {
    color: "#0f766e",
    icon: (
      <>
        <circle cx="50" cy="30" r="7" />
        <ellipse cx="50" cy="30" rx="28" ry="11" />
        <ellipse cx="50" cy="30" rx="28" ry="11" transform="rotate(60 50 30)" />
        <ellipse
          cx="50"
          cy="30"
          rx="28"
          ry="11"
          transform="rotate(120 50 30)"
        />
      </>
    ),
  },
  history: {
    color: "#92400e",
    icon: (
      <>
        <path d="M22 22L50 6l28 16zM28 26v22M42 26v22M58 26v22M72 26v22M20 52h60" />
      </>
    ),
  },
  language: {
    color: "#1e3a8a",
    icon: (
      <>
        <path d="M50 14C40 7 28 7 20 11v38c8-4 20-4 30 3 10-7 22-7 30-3V11c-8-4-20-4-30 3zv38" />
      </>
    ),
  },
  art: {
    color: "#9d174d",
    icon: (
      <>
        <path d="M16 36L84 8 62 52 46 40zM46 40L84 8M46 40v14l7-9" />
      </>
    ),
  },
  media: {
    color: "#334155",
    icon: (
      <>
        <rect x="20" y="16" width="60" height="36" rx="5" />
        <path d="M38 16l5-8h14l5 8" />
        <circle cx="50" cy="34" r="11" />
      </>
    ),
  },
};

type Contest = {
  title: string;
  description: string;
  category: keyof typeof art;
  url: string;
};

const contests: Contest[] = [
  {
    title: "STEM-підхід до прогресивних технологій",
    description: "Науково-пошукові роботи, онлайн-конференція.",
    category: "science",
    url: "https://docs.google.com/document/d/14kkBhcZsu0O3cILiULQuUWymEJLe67wc/view",
  },
  {
    title: "Історико-краєзнавча енциклопедистика рідного краю",
    description: "Міський конкурс пошуково-дослідницьких робіт.",
    category: "history",
    url: "https://docs.google.com/document/d/1MPFDItJd0l4I0zsHvtoUrUjWYDr1QAfs/view",
  },
  {
    title: "Видатні діячі української державності",
    description: "Міський захист творчих проєктів і презентацій.",
    category: "history",
    url: "https://docs.google.com/document/d/1cWah6uPweijENuNc9dHjPHiWVHObxpLU/view",
  },
  {
    title: "XXVI Всеукраїнський конкурс учнівської творчості",
    description: "II (міський) етап, гасло «Об’єднаймося ж, брати мої!».",
    category: "language",
    url: "https://drive.google.com/file/d/1ttcsB-9gLk1qaGuAPcZ38lAbbkwDNk4Y/view",
  },
  {
    title: "ЕкоМісто 2050",
    description: "Обласні науково-дослідницькі проєкти про екологію міста.",
    category: "science",
    url: "https://docs.google.com/document/d/1rtnxwPgRd0OVXPXIhwsH3lOjtsPkFV2T/view",
  },
  {
    title: "Жива культура: від традиції до сучасності",
    description: "Проєкти про літературу, фольклор і мистецтво.",
    category: "language",
    url: "https://docs.google.com/document/d/1VaR-BMgBSU26i1Lu9-w7EqLNSL_dEHIN/view",
  },
  {
    title: "Зима іде – свята веде",
    description: "Міська виставка-конкурс дитячої творчості.",
    category: "art",
    url: "https://docs.google.com/document/d/14pPEflcE4ftxRInw05zLWmtD4B6K-EYU/view",
  },
  {
    title: "Коріння",
    description: "Обласні творчі роботи про спадщину Дніпропетровщини.",
    category: "history",
    url: "https://docs.google.com/document/d/1DN94Cylyl1A9HwZ9gAF2lOAc7d1VnRWi/view",
  },
  {
    title: "Кривий Ріг – моє місто",
    description: "Міський конкурс екскурсоводів.",
    category: "history",
    url: "https://docs.google.com/document/d/1boavzvWjj5DvfIJhgu4o5d1BDgpcJCZg/view",
  },
  {
    title: "Щаслива мить",
    description: "Обласний бліц-конкурс фотографії.",
    category: "media",
    url: "https://docs.google.com/document/d/1ZCgECJhpukAVWtItD9DhQxic7PEO1w7s/view",
  },
  {
    title: "Мовний детектив",
    description: "Обласний конкурс філологічних розвідок.",
    category: "language",
    url: "https://drive.google.com/file/d/1BN-10ALr-FOuNm_e9AdymsfQM3R6nEMA/view",
  },
  {
    title: "XVII конкурс імені Тараса Шевченка",
    description: "Другий етап мовно-літературного конкурсу.",
    category: "language",
    url: "https://docs.google.com/document/d/1U4Ab1xdo6y4qY-jwnHjM94K5J3U7zRD8/view",
  },
  {
    title: "Мій голос – моя громада",
    description: "Відкритий конкурс есе «Прокачай свою громаду».",
    category: "language",
    url: "https://docs.google.com/document/d/1pXXDrEuA2GMkK7qkvojjtTzlblh7cMUE/view",
  },
  {
    title: "Об’єктив незламності",
    description: "Відкритий конкурс, чотири вікові категорії.",
    category: "media",
    url: "https://docs.google.com/document/d/1tvNf_NxlrwFZYB1yP35l6ve24NGNzfkd/view",
  },
  {
    title: "Паперові мрії",
    description: "Заочний конкурс оригамі та паперопластики.",
    category: "art",
    url: "https://docs.google.com/document/d/1leVZcFRyeSgV_cOy-lf33n3RqTT_Vh53/view",
  },
  {
    title: "Право бути у кадрі",
    description: "Онлайн-фотомарафон про усмішку.",
    category: "media",
    url: "https://docs.google.com/document/d/1tPBysrgBX2ZQ3-apcA8ltB_abrGaFPo-/view",
  },
  {
    title: "Світло для кожного",
    description: "Обласна акція до Дня людей з інвалідністю.",
    category: "art",
    url: "https://docs.google.com/document/d/1oZWDs2dUa23xC0W6Fe1o3N-CpjZiTtrw/view",
  },
  {
    title: "Світло, що не згасає",
    description: "Відкритий практикум зі світлових схем.",
    category: "media",
    url: "https://docs.google.com/document/d/15atBhqBP7Q56qu9oHjONlna_VmRrr4WO/view",
  },
  {
    title: "Талановита дитина – талановита країна!",
    description: "V обласний конкурс-фестиваль, дистанційно.",
    category: "art",
    url: "https://drive.google.com/file/d/12v3ajVUnHk568FLpMxiyvqkgLABn7kSg/view",
  },
  {
    title: "Україна між світовими війнами (1917–1939)",
    description: "VI Відкритий конкурс документального кіно.",
    category: "media",
    url: "https://docs.google.com/document/d/1xDUidkXln9P9y_yZRBIWkU4UJ6NXm32A/view",
  },
];

function RouteComponent() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {contests.map(({ title, description, category, url: link }) => (
          <article
            key={title}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900"
          >
            <div style={{ backgroundColor: art[category].color }}>
              <svg
                viewBox="0 0 100 60"
                fill="none"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinejoin="round"
                aria-hidden="true"
                className="aspect-5/3 w-full"
              >
                {art[category].icon}
              </svg>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="mt-2 text-sm text-slate-700">{description}</p>
              <div className="mt-auto pt-4">
                <ExternalLink
                  href={link || undefined}
                  unstyled
                  aria-disabled={!link}
                  className="inline-block rounded-md bg-blue-900 px-4 py-2 text-sm text-white aria-disabled:opacity-50"
                >
                  Відкрити положення
                </ExternalLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
