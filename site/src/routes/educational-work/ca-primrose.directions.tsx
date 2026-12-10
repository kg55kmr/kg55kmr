import { createFileRoute } from "@tanstack/react-router";
import { Snowdrop } from "./-components/snowdrop";

export const Route = createFileRoute(
  "/educational-work/ca-primrose/directions",
)({
  component: RouteComponent,
  staticData: {
    title: "Напрямки діяльності",
  },
});

const tasks = [
  "об’єднання дітей, підлітків та дорослих з метою вироблення програм та видів діяльності, спрямованих на виконання добрих і корисних справ;",
  "захист прав та інтересів членів організації;",
  "виховання у дітей віри в себе, в свої сили;",
  "пізнання та поліпшення навколишнього середовища;",
  "збереження та примноження традицій свого народу;",
  "знайомство з історичним минулим України;",
  "залучення дітей та підлітків до ведення здорового способу життя;",
  "виховання в дусі поваги до старших, піклування про молодших, своїх рідних, близьких, друзів;",
  "надання шефської допомоги людям з інвалідністю та людям похилого віку.",
];

function RouteComponent() {
  return (
    <div className="px-4 pb-12 text-left text-lg text-[#103d6b]">
      <header className="mb-10 flex items-end justify-center gap-3">
        <Snowdrop />
        <h1 className="text-center text-[clamp(24px,4.5vw,40px)] leading-tight font-bold">
          Основні напрямки діяльності ДЮГО «Первоцвіт»
        </h1>
        <Snowdrop flip />
      </header>

      <section className="rounded-2xl bg-[#103d6b] p-7 text-white">
        <h2 className="mb-3 text-[clamp(22px,3.5vw,28px)] font-bold text-[#f5c65a]">
          1. Основна мета:
        </h2>
        <p className="text-[1.15em]">
          <b className="text-[#f5c65a]">Допомогти</b> кожному члену організації{" "}
          <b className="text-[#f5c65a]">розкрити та затвердити себе</b>,
          розвивати здібності дітей та підлітків, спрямовувати на виконання
          корисних справ, необхідних для суспільства.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-[clamp(22px,3.5vw,28px)] font-bold">
          2. Завдання діяльності:
        </h2>
        <p>
          Діяльність ДЮГО «ПЕРВОЦВІТ» спрямована на вирішення таких завдань:
        </p>
        <ul className="mt-5 grid list-none gap-x-8 p-0 sm:grid-cols-2">
          {tasks.map((task) => (
            <li
              key={task}
              className="relative border-t border-[#dbe3ec] py-3.5 pl-7 before:absolute before:left-1 before:font-extrabold before:text-[#b9820f] before:content-['–']"
            >
              {task}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
