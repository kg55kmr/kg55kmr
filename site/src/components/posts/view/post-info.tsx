type Props = {
  title: string;
  date: string;
};

export function PostInfo(props: Props) {
  const { title, date } = props;
  return (
    <div className="font-roboto-condensed flex flex-col gap-1">
      <div className="text-2xl font-bold">{title}</div>
      <div className="self-start rounded-2xl bg-yellow-100 p-2 text-lg">
        {date}
      </div>
    </div>
  );
}
