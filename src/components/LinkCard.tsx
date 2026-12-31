type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onOpen: () => void;
};

export default function LinkCard({ title, url, count, onOpen }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onOpen}
      onAuxClick={(event) => {
        // 마우스 가운데 버튼으로 새 탭을 여는 경우도 셉니다.
        if (event.button === 1) onOpen();
      }}
      className="grid min-h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl border border-zinc-300 px-5 py-4 font-medium transition-colors hover:border-emerald-600 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:border-zinc-700 dark:hover:bg-emerald-950"
    >
      <span className="col-start-2 text-center">{title}</span>
      <span className="text-right text-xs font-normal whitespace-nowrap tabular-nums text-zinc-500 dark:text-zinc-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
