import { createFileRoute } from "@tanstack/react-router";
import { Snowdrop } from "./-components/snowdrop";

export const Route = createFileRoute("/educational-work/ca-primrose/structure")(
  {
    component: RouteComponent,
    staticData: {
      title: "Структура та девіз",
    },
  },
);

const levels = [
  "Загальні збори здобувачів освіти",
  "Рада лідерів учнівського самоврядування",
  "Президент та заступники",
];

const sectors = [
  "Інформаційно-медійний центр",
  "Культурно-масовий та спортивний сектор",
  "Волонтерський та екологічний сектор",
  "Сектор дисципліни, правової культури та ініціатив",
];

function RouteComponent() {
  return (
    <div className="px-4 pb-12 text-center text-lg text-[#103d6b]">
      <header className="flex items-end justify-center gap-3">
        <Snowdrop />
        <h1 className="text-center text-[clamp(26px,5vw,42px)] leading-tight font-bold">
          Структура та девіз
          <br />
          ДЮГО «Первоцвіт»
        </h1>
        <Snowdrop flip />
      </header>

      <blockquote className="mt-8 mb-12 border-y-[3px] border-[#e9b43c] px-4 py-6">
        <span className="block font-bold text-[#8a6208]">Девіз:</span>
        <p className="mt-1.5 text-[clamp(24px,4.5vw,36px)] font-extrabold">
          «Діяти разом — творити зміни!»
        </p>
      </blockquote>

      <h2 className="mb-6 text-[clamp(21px,3.5vw,28px)] font-bold">
        Структура учнівського самоврядування:
      </h2>

      <ul className="m-0 list-none p-0">
        {levels.map((level) => (
          <li
            key={level}
            className="relative mx-auto mb-7 max-w-120 rounded-xl bg-[#103d6b] p-4 font-bold text-white after:absolute after:top-full after:left-1/2 after:h-7 after:border-l-[3px] after:border-[#e9b43c]"
          >
            {level}
          </li>
        ))}
      </ul>

      <ul className="m-0 grid list-none gap-4 border-t-[3px] border-[#e9b43c] p-0 pt-5 sm:grid-cols-2">
        {sectors.map((sector) => (
          <li
            key={sector}
            className="flex items-center justify-center rounded-xl border-2 border-[#103d6b] px-4 py-5 font-semibold"
          >
            {sector}
          </li>
        ))}
      </ul>
    </div>
  );
}
