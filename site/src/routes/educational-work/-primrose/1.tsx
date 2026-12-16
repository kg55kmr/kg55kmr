import { definePost } from "~/components/posts";
import { ViewPost } from "~/components/posts/view";
import { usePost } from "~/hooks/use-queries";

export default definePost({
  title: "🇺🇦 «СпільноДвіж: діємо для України» — молодь, яка надихає та змінює!",
  preview:
    "Драйв, нові ідеї, цікаві знайомства та щирі емоції — саме так для лідерів учнівського самоврядування Криворізької гімназії № 55 КМР пройшов Форум молоді «СпільноДвіж: діємо для України», присвячений Дню Гідності та Свободи.",
  content: Content,
});

function Content() {
  const data = usePost("news", "2026-11-26");
  return <ViewPost type="news" id="2026-11-26" post={data}></ViewPost>;
}
