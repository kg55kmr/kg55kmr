import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/educational-work/ca-primrose/")({
  component: RouteComponent,
  staticData: {
    title: "Загальна інформація",
  },
});

const bodies = [
  {
    name: "Загальні збори (учнівська конференція)",
    text: " — найвищий орган учнівського самоврядування, що скликається не рідше двох разів на рік для визначення стратегії та обговорення ключових ініціатив.",
  },
  {
    name: "Учнівська рада",
    text: " — виконавчий орган, який збирається щомісяця для координації проєктів. До її складу входять обрані представники від класів.",
  },
  {
    name: "Голова учнівської ради",
    text: " — лідер або лідерка самоврядування, якого обирають шляхом прямого таємного голосування. Повноваження набуваються після складання урочистої обіцянки перед учнівською спільнотою.",
  },
  {
    name: "Класне самоврядування.",
    text: " Щовересня у 5–9 класах відбуваються демократичні вибори органів класного самоврядування та їхніх лідерів, які представляють інтереси однокласників в Учнівській раді.",
  },
];

const commissions = [
  {
    name: "Культури та дозвілля",
    color: "border-violet-500",
    text: " — організовує тематичні заходи, челенджі, творчі події, популяризує українську мову, культуру та сучасні традиції.",
  },
  {
    name: "Освіти та розвитку",
    color: "border-amber-400",
    text: " — сприяє пізнавальній активності, підтримує інтелектуальні ігри, дебати, учнівські клуби за інтересами та медіапроєкти.",
  },
  {
    name: "Безпеки та взаємоповаги",
    color: "border-emerald-600",
    text: " — формує культуру доброзичливого середовища, протидіє булінгу, дбає про бережливе ставлення до шкільного простору та майна.",
  },
];

function Primrose() {
  return (
    <svg
      viewBox="-50 -50 100 100"
      aria-hidden="true"
      className="h-28 w-28 shrink-0 sm:h-40 sm:w-40"
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle})`}
          d="M0 0C-30-14-28-48-8-46Q0-45 0-38Q0-45 8-46C28-48 30-14 0 0Z"
          className="fill-amber-300"
        />
      ))}
      <circle r="9" className="fill-amber-500" />
      <circle r="3.5" className="fill-emerald-800" />
    </svg>
  );
}

const h2 = "text-2xl font-bold text-emerald-950";

function RouteComponent() {
  return (
    <div className="px-4 py-8 text-left leading-relaxed text-slate-700">
      <header className="flex flex-col-reverse items-start gap-6 rounded-3xl bg-emerald-950 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div>
          <h1 className="text-left text-3xl leading-tight font-extrabold text-white sm:text-4xl">
            Дитячо-юнацьке громадське об'єднання «Первоцвіт»
          </h1>
          <p className="mt-4 max-w-2xl text-emerald-50">
            ДЮГО «Первоцвіт» діє в Криворізькій гімназії №55 КМР з 1998 року.
            Сьогодні це спільнота активних та ініціативних здобувачів освіти,
            які прагнуть розвиватися, реалізовувати власні проєкти та робити
            освітній простір комфортним, безпечним і сучасним.
          </p>
        </div>
        <Primrose />
      </header>

      <section className="mt-14">
        <h2 className={h2}>Наша мета та принципи.</h2>
        <p className="mt-4 max-w-3xl">
          Ми розвиваємо культуру відповідального лідерства, партнерства та
          взаємоповаги між усіма учасниками освітнього процесу. Діяльність
          «Первоцвіту» ґрунтується на засадах добровільності, рівності прав,
          відкритості та демократизму. Кожен учень чи учениця має право вільно
          висловлювати свою думку, ініціювати зміни та брати участь в ухваленні
          рішень, що стосуються життя гімназії.
        </p>
      </section>

      <section className="mt-14">
        <h2 className={h2}>Структура та як ми працюємо.</h2>
        <ul className="mt-5 ml-2 list-none border-l-4 border-emerald-200 p-0">
          {bodies.map((item) => (
            <li key={item.name} className="relative pb-6 pl-6 last:pb-0">
              <span className="absolute top-1 -left-2.75 h-4.5 w-4.5 rounded-full border-4 border-emerald-700 bg-white" />
              <b className="text-emerald-950">{item.name}</b>
              {item.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <p>
          <b className="text-2xl text-emerald-950">
            Проєктні комісії (центри).
          </b>
        </p>
        <p>Робота організована за ключовими напрямами:</p>
        <ul className="mt-5 grid list-none gap-6 p-0 md:grid-cols-3">
          {commissions.map((item) => (
            <li key={item.name} className={`border-t-4 pt-4 ${item.color}`}>
              <b className="text-lg text-emerald-950">{item.name}</b>
              {item.text}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-14 rounded-2xl bg-amber-50 p-6">
        <b className="text-emerald-950">Ключові напрями діяльності:</b>{" "}
        громадянська та правова освіта, волонтерство й благодійність, розвиток
        лідерських та м’яких навичок (soft skills), популяризація здорового
        способу життя та ментального здоров’я, національно-патріотичне
        виховання.
      </p>

      <p className="mt-8 rounded-3xl bg-emerald-50 p-6 text-lg sm:p-10">
        <b className="mb-2 block text-2xl text-emerald-950">
          Екологічні ініціативи.
        </b>
        Щороку ми проводимо природоохоронні кампанії{" "}
        <b className="text-emerald-800">«Знай. Люби. Бережи»</b> та{" "}
        <b className="text-emerald-800">«Збережемо первоцвіти»</b>. Учні
        створюють інформаційні кампанії, постери, інтерактивні матеріали,
        екопроєкти та долучаються до міських екологічних конкурсів і толок.
      </p>

      <p className="mt-14 max-w-3xl">
        <b className="mb-2 block text-2xl text-emerald-950">
          Партнерство та підтримка.
        </b>
        У гімназії функціонує простір, дружній до дитини «Посмішка», створений
        за підтримки ЮНІСЕФ, БФ «Посмішка ЮА», ГО «Аваліст» та інших партнерів.
        Це безпечний осередок для психосоціальної підтримки, неформальної
        освіти, тренінгів, арттерапії та спільного дозвілля.
      </p>

      <p className="mt-10 max-w-3xl">
        <b className="mb-2 block text-2xl text-emerald-950">
          Атрибутика та простір.
        </b>
        Об’єднання має власну символіку (прапор, емблему), інформаційні ресурси
        в гімназії та окремий простір для засідань і командної роботи.
      </p>
    </div>
  );
}
// return (
//   <>
//     <ImageKitCarousel
//       path="educational-work/report-primrose"
//       className="mb-5"
//     />

//     <Collapsible title="Архів">
//       <div className="gap-x-10 lg:columns-2">
//         <YouTube videoId="4r8PUk13xLU" />
//         <YouTube videoId="jaxjlIoR46w" />
//       </div>
//     </Collapsible>
//   </>
// );
