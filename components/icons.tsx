export function Icon({ name, size = 20 }: { name: "spark" | "upload" | "file" | "check" | "arrow" | "expand" | "chevron" | "alert" | "more"; size?: number }) {
  const paths: Record<string, React.ReactNode> = {
    spark: <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Zm7 12 .8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z" />,
    upload: <><path d="M12 16V3m0 0L7 8m5-5 5 5"/><path d="M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h6"/></>,
    check: <path d="m5 12 4.2 4.2L19 6.5"/>, arrow: <path d="M5 12h14m-6-6 6 6-6 6"/>, expand: <><path d="M15 3h6v6M9 21H3v-6M21 15v6h-6M3 9V3h6"/></>, chevron: <path d="m9 18 6-6-6-6"/>, alert: <><circle cx="12" cy="12" r="9"/><path d="M12 8v5m0 3h.01"/></>, more: <><circle cx="5" cy="12" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/><circle cx="19" cy="12" r="1" fill="currentColor"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}
