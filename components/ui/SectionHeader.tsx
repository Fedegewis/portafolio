type Props = {
  index: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

/** Big display heading shared by every section: (01) eyebrow, giant title, optional subtitle. */
export default function SectionHeader({ index, title, subtitle, align = "left" }: Props) {
  const centered = align === "center";
  return (
    <header
      className={`mb-14 md:mb-20 flex flex-col gap-6 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div>
        <span className="eyebrow mb-4 inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />({index})
        </span>
        <h2 className="section-title">{title}</h2>
      </div>
      {subtitle && (
        <p
          className={`max-w-xs text-sm uppercase tracking-[0.15em] text-gray-500 ${
            centered ? "" : "md:text-right md:pb-3"
          }`}
        >
          {subtitle}
        </p>
      )}
    </header>
  );
}
