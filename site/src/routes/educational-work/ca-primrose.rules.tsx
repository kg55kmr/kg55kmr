import { createFileRoute } from "@tanstack/react-router";
import { Snowdrop } from "./-components/snowdrop";

export const Route = createFileRoute("/educational-work/ca-primrose/rules")({
  component: RouteComponent,
  staticData: {
    title: "Правила",
  },
});

const rules = [
  "Сміливіше внось свої пропозиції для прийняття колективного рішення.",
  "Не бійся, що вносиш ідеї прості, з банку ідей відберемо золоті.",
  "Думку викладай розважливо, якщо потрібно — повтори.",
  "Часу не марнуй, пропозиції внось коротко і ясно.",
  "Чітко втямиш — краще зробиш.",
  "Погодився легко — не означає, що сприйняв глибоко.",
  "Не думай, що ти в чомусь переважаєш друзів, і не смій задаватись.",
  "Довіру треба розуміти так: все перевіряється ділом, турботою і дружбою.",
  "Перш ніж прийняти рішення, навчись бездоганно його виконувати.",
  "Усяке діло вінчає результат. Не соромно помилятись. Соромно не вміти виправлятись.",
  "Зауваження приймаються, пропозиції виконуються.",
  "Твори, фантазуй сміливіше — шукай шляхів виконання рішень.",
  "Не відкладай на завтра вирішення того питання, яке необхідно і можна вирішити сьогодні.",
  "Прийняв рішення — виконуй! Доручив іншим — довіряй!",
];

const allowed = [
  "Надихати на справи.",
  "Підтримувати будь-яке починання.",
  "Довіряти і не поспішати.",
  "Переконувати і бути впевненим у правоті.",
  "Дивитись на проблеми з точки зору товаришів.",
  "Радити, але не нав’язувати.",
  "Надихати, а не пригнічувати.",
  "Підтримувати, а не критикувати.",
  "Поважати, але в жодному разі не принижувати.",
  "Не вимагати від інших того, чого не вимагаєш від себе.",
  "Справу робити, а не керувати.",
  "Створити гарну репутацію своїм товаришам.",
  "Визнавати свою неправоту швидко і рішуче.",
  "Не звинувачувати ні в чому інших.",
  "Не сперечатись — супереч — не кращий спосіб з’ясування стосунків.",
  "Поважати думку інших.",
];

const results = [
  "Спілкування з педагогами та органами місцевої влади",
  "Одержання знань і навичок самостійної роботи та корисної інформації",
];

function RouteComponent() {
  return (
    <div className="px-4 pb-12 text-left text-[#103d6b]">
      <header className="mb-10 flex items-end justify-center gap-3">
        <Snowdrop />
        <h1 className="text-center text-[clamp(24px,4.5vw,40px)] leading-tight font-bold">
          Правила учнівського самоврядування
          <br />
          ДЮГО «Первоцвіт»
        </h1>
        <Snowdrop flip />
      </header>

      <div className="grid items-start gap-10 md:grid-cols-[1.15fr_1fr]">
        <section>
          <h2 className="mb-4 text-2xl font-bold">Правила:</h2>
          <ol className="m-0 list-none p-0">
            {rules.map((rule, index) => (
              <li
                key={rule}
                className="flex gap-3.5 border-b border-[#dbe3ec] py-3"
              >
                <span
                  aria-hidden="true"
                  className="grid h-7.5 w-7.5 shrink-0 place-items-center rounded-full bg-[#103d6b] text-sm font-bold text-white"
                >
                  {index + 1}
                </span>
                {rule}
              </li>
            ))}
          </ol>
        </section>

        <div>
          <section className="rounded-2xl bg-[#f3f7fb] p-6">
            <h2 className="mb-4 text-2xl font-bold">Дозволяється:</h2>
            <ul className="m-0 list-none p-0">
              {allowed.map((item, index) => (
                // у списку є повтор, тому ключ — індекс
                <li
                  key={index}
                  className="relative py-1 pl-5 before:absolute before:top-3 before:left-0 before:h-2 before:w-2 before:rounded-full before:bg-[#e9b43c]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-6 rounded-2xl bg-[#f5c65a] p-6 text-center text-[clamp(22px,3vw,28px)] leading-snug font-extrabold">
            Боятися не діла,
            <br />а бездіяльності
            <br />
            та байдужості.
          </p>
        </div>
      </div>

      <section className="mt-10 rounded-2xl border-2 border-[#103d6b] p-6">
        <h2 className="mb-4 text-2xl font-bold">В результаті роботи:</h2>
        <ul className="m-0 list-none p-0">
          {results.map((result) => (
            <li key={result} className="pl-5 -indent-5">
              – {result}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
