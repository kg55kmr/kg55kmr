type Props = {
  title: string;
  date: string;
};

export function PostInfo(props: Props) {
  const { title, date } = props;
  return (
    <div className="font-roboto-condensed mb-2 flex flex-col gap-1">
      <div className="text-2xl font-bold">{title}</div>
      <div className="self-start rounded-2xl bg-yellow-100 px-2 py-1 text-lg">
        {date}
      </div>
    </div>
  );
}
