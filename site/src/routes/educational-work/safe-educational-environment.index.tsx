import { createFileRoute } from "@tanstack/react-router";
import { Phone, ShieldAlert, SquareText, User } from "lucide-react";
import { ExternalLink } from "~/components/link";
import { employees } from "~/data/employees";

export const Route = createFileRoute(
  "/educational-work/safe-educational-environment/",
)({
  component: RouteComponent,
  staticData: {
    title: "Загальна інформація",
  },
});

const phones = [
  {
    number: "116 111",
    number2: "0 800 500 225",
    info: "Національна дитяча гаряча лінія",
  },
  {
    number: "116 123",
    number2: "0 800 500 335",
    info: "Гаряча лінія з попередження домашнього насильства",
  },
  {
    number: "1547",
    info: "Урядова гаряча лінія з протидії торгівлі людьми та домашньому насильству",
  },
  { number: "0 800 213 103", info: "Безоплатна правнича допомога" },
  {
    number: "1678",
    info: "Уповноважений Верховної Ради України з прав людини",
  },
  {
    number: "102",
    info: "Національна поліція України",
  },
];

const bullyingSigns = [
  "систематичність (повторюваність) діянь;",
  "нерівність сил між кривдником і потерпілим;",
  "умисність дій, спрямованих на приниження, залякування, підпорядкування;",
  "шкода здоров’ю або емоційному стану дитини.",
];

const bullyingForms = [
  {
    title: "Фізичний",
    text: "штовханина, побої, псування чи відбирання речей.",
  },
  {
    title: "Психологічний",
    text: "образи, глузування, погрози, ігнорування, бойкот, поширення чуток.",
  },
  {
    title: "Економічний",
    text: "вимагання грошей, примус віддавати речі, навмисне псування майна.",
  },
  {
    title: "Сексуальний",
    text: "непристойні коментарі, жести, домагання, примус до небажаних дій.",
  },
  {
    title: "Кібербулінг",
    text: "цькування в соцмережах і месенджерах, образливі повідомлення, поширення особистих фото чи відео без згоди.",
  },
];

const victimSigns = [
  "не хоче йти до школи, шукає причини залишитися вдома;",
  "змінилися настрій, сон, апетит, успішність;",
  "стала замкнутою, тривожною, плаксивою;",
  "з’являються синці, подряпини, пошкоджені чи зниклі речі;",
  "уникає телефона або, навпаки, нервово реагує на повідомлення.",
];

const actions = [
  {
    title: "Дитині",
    text: "Розповісти дорослому, якому довіряєш: батькам, класному керівнику, психологу, адміністрації. Не відповідати агресією, зберегти докази (скриншоти, повідомлення).",
  },
  {
    title: "Батькам",
    text: "Вислухати дитину без осуду, подати письмову заяву керівнику закладу, за потреби звернутися до поліції.",
  },
  {
    title: "Педагогам",
    text: "Негайно реагувати на кожен випадок, інформувати керівника закладу, не залишати без уваги жодного прояву цькування.",
  },
];

const contacts = [
  "класний керівник;",
  "практичний психолог;",
  "соціальний педагог;",
  "адміністрація закладу.",
];

function TelephoneNumbers() {
  return (
    <div>
      <div className="flex h-15 items-center gap-2">
        <Phone className="size-10 rounded-2xl bg-red-100 p-2 text-red-400" />
        <h1 className="text-lg font-bold">Телефони довіри та гарячі лінії</h1>
      </div>
      <div className="grid auto-rows-fr gap-x-10 gap-y-5 sm:grid-cols-2">
        {phones.map((v) => (
          <div
            key={v.number}
            className="flex flex-col justify-center rounded-xl border border-slate-300 p-2 text-center"
          >
            <div className="font-roboto-condensed text-lg font-bold text-blue-700">
              {v.number}
            </div>
            <div className="text-sm">{v.info}</div>
            {v.number2 && (
              <div className="text-sm">
                (або{" "}
                <span className="font-bold text-blue-700">{v.number2}</span>)
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ResponsiblePerson() {
  const info = employees.byPosition("заступник директора з виховної роботи")[0];

  return (
    <div>
      <div className="flex h-15 items-center gap-2">
        <User className="size-10 rounded-2xl bg-blue-100 p-2 text-blue-500" />
        <div>
          <h1 className="text-lg font-bold">Відповідальна особа</h1>
          <div className="text-sm text-gray-500">
            За оперативне реагування у випадку звернення щодо фактів булінгу
            (цькування) у гімназії
          </div>
        </div>
      </div>
      <div className="flex gap-4 rounded-xl border border-slate-300 p-4">
        <img src={info.image} className="h-50 rounded-2xl" />
        <div className="font-roboto-condensed flex flex-col gap-3">
          <div>
            <div className="text-lg font-bold">{info.name}</div>
            <div>{info.position}</div>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="size-10 rounded-2xl bg-red-100 p-2 text-red-400" />
            <div>(096) 095-04-11</div>
          </div>
          <div className="flex items-center gap-2">
            <SquareText className="size-10 rounded-2xl bg-blue-100 p-2 text-blue-400" />
            <ExternalLink href="https://drive.google.com/file/d/1PrCmOcfCVmFFNDTablKC4CPHaaaWKoDa/view">
              Зразок заяви про випадки булінгу (цькування)
            </ExternalLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((v) => (
        <li key={v}>{v}</li>
      ))}
    </ul>
  );
}

function BullyingInfo() {
  return (
    <section className="flex flex-col gap-6 lg:col-span-2">
      <div className="flex items-center gap-2">
        <ShieldAlert className="size-10 rounded-2xl bg-red-100 p-2 text-red-400" />
        <h1 className="text-lg font-bold">Протидія булінгу (цькуванню)</h1>
      </div>

      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="font-roboto-condensed text-lg font-bold">
            Що таке булінг
          </h2>
          <p>
            Булінг (цькування) — це діяння учасників освітнього процесу, які
            полягають у психологічному, фізичному, економічному, сексуальному
            насильстві, зокрема із застосуванням електронних комунікацій. Воно
            вчиняється стосовно малолітньої чи неповнолітньої особи (або такою
            особою стосовно інших учасників освітнього процесу), внаслідок чого
            могла бути чи була заподіяна шкода психічному або фізичному здоров’ю
            потерпілого.
          </p>
          <div className="font-bold">Ознаки булінгу:</div>
          <BulletList items={bullyingSigns} />
          <p>
            Одноразовий конфлікт між рівними за статусом учасниками, як правило,
            булінгом не вважається, але теж потребує уваги.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-roboto-condensed text-lg font-bold">
            Основні форми булінгу
          </h2>
          {bullyingForms.map((v) => (
            <div key={v.title} className="border-l-4 border-blue-700 pl-3">
              <span className="font-bold">{v.title}</span>: {v.text}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="font-roboto-condensed text-lg font-bold">
            Ознаки того, що дитина зазнає булінгу
          </h2>
          <BulletList items={victimSigns} />
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-roboto-condensed text-lg font-bold">
            До кого звернутися в гімназії
          </h2>
          <BulletList items={contacts} />
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="font-roboto-condensed text-lg font-bold">Як діяти</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {actions.map((v) => (
            <div
              key={v.title}
              className="rounded-xl border border-slate-300 p-4"
            >
              <div className="mb-1 font-bold">{v.title}</div>
              <div className="text-sm">{v.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
        <div className="flex flex-col gap-3">
          <h2 className="font-roboto-condensed text-lg font-bold">
            Порядок реагування в закладі
          </h2>
          <p>
            Повідомлення про насильство чи ознаки булінгу (усно, письмово, за
            телефоном, електронною поштою, через скриньку або анонімно)
            реєструється в день надходження, а керівник закладу розглядає його
            протягом однієї доби. Якщо виявлено ознаки насильства, керівник
            невідкладно, не пізніше ніж через 3 години, письмово повідомляє
            Національну поліцію та службу у справах дітей. Випадок розглядає
            комісія закладу, постраждалим і кривдникам надається психологічна
            підтримка. Чи є діяння булінгом юридично, визначає лише суд.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="font-roboto-condensed text-lg font-bold">
            Відповідальність
          </h2>
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm">
            За булінг передбачена адміністративна відповідальність за статтею
            173-4 Кодексу України про адміністративні правопорушення. За дітей
            віком від 14 до 16 років відповідальність несуть батьки або особи,
            які їх замінюють.
          </div>
        </div>
      </div>
    </section>
  );
}

function RouteComponent() {
  return (
    <div className="grid gap-x-20 gap-y-10 lg:grid-cols-2">
      <BullyingInfo />
      <TelephoneNumbers />
      <ResponsiblePerson />
    </div>
  );
}
