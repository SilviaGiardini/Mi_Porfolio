type SectionHeadingProps = {
  title: string;
  lead?: string;
};

function SectionHeading({ title, lead }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {lead && <p>{lead}</p>}
    </div>
  );
}

export default SectionHeading;
