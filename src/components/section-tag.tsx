interface SectionTagProps {
  index: string;
  label: string;
}

export function SectionTag({ index, label }: SectionTagProps) {
  return (
    <div className="section-tag" data-index={index} data-label={label}>
      <span>{index}</span>
      <span>{label}</span>
    </div>
  );
}
