import { createFileRoute } from "@tanstack/react-router";
import { Snowdrop } from "./-components/snowdrop";

export const Route = createFileRoute(
  "/educational-work/ca-primrose/conditions-for-effectiveness",
)({
  component: RouteComponent,
  staticData: {
    title: "Умови ефективності",
  },
});

const conditions = [
  {
    title: "1. Партнерство",
    text: "Співпраця без формалізму та бар’єрів у діалозі «здобувачі освіти – педагоги – адміністрація».",
    icon: "M2 7l4-2 6 2 6-2 4 2v8l-3 1-5 4-8-5-4-1zM12 7l-4 4q2 2 5-1l6 6",
  },
  {
    title: "2. Робота з активом",
    text: "Опора на лідерів класів, парламенту й гуртків: інструктаж, обмін досвідом, заохочення ініціатив.",
    icon: "M9 7a3 3 0 106 0 3 3 0 10-6 0M3 10a2 2 0 104 0 2 2 0 10-4 0M17 10a2 2 0 104 0 2 2 0 10-4 0M7 20v-3a5 5 0 0110 0v3M2 19v-1a3 3 0 015-2M22 19v-1a3 3 0 00-5-2",
  },
  {
    title: "3. Спільні перспективи",
    text: "Постійний рух уперед через спільні цілі, які об’єднують колектив та відповідають інтересам молоді.",
    icon: "M2 13a9 9 0 1018 0 9 9 0 10-18 0M6 13a5 5 0 1010 0 5 5 0 10-10 0M11 13l8-8M17 3v4h4",
  },
  {
    title: "4. Суспільна думка",
    text: "Жива реакція колективу на події: відкриті обговорення, вміння чути критику та приймати зважені рішення.",
    icon: "M3 3h13v10H8l-5 4zM16 8h5v13l-4-4h-7v-4M6 7h7M6 10h5",
  },
  {
    title: "5. Ситуація змагання",
    text: "Здорова конкуренція з чіткими правилами, прозорими умовами та публічним підбиттям підсумків.",
    icon: "M7 3h10v6a5 5 0 01-10 0zM7 5H3q0 6 5 6M17 5h4q0 6-5 6M12 14v4M8 21h8l-1-3H9z",
  },
  {
    title: "6. Залучення кожного та підтримка",
    text: "Участь усіх у спільних справах і педагогічний супровід замість контролю: повага до кожної ініціативи.",
    icon: "M13 13L8 8a3.5 3.5 0 015-5 3.5 3.5 0 015 5zM2 15h4q3 0 6 3h4M2 21h5l6 1 9-6q-2-2-5 0l-4 2",
  },
];

function RouteComponent() {
  return (
    <div className="px-4 pb-12 text-left text-[#103d6b]">
      <header className="mb-10 flex items-end justify-center gap-3">
        <Snowdrop />
        <h1 className="text-center text-[clamp(23px,4.5vw,40px)] leading-tight font-bold">
          Умови ефективності самоврядування ДЮГО «Первоцвіт»
        </h1>
        <Snowdrop flip />
      </header>

      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5 p-0">
        {conditions.map((item) => (
          <li
            key={item.title}
            className="rounded-2xl border border-t-[5px] border-[#cfdbe8] border-t-[#e9b43c] p-6"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-11 w-11"
            >
              <path d={item.icon} />
            </svg>
            <h2 className="mt-3.5 mb-2 text-xl leading-snug font-bold">
              {item.title}
            </h2>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
