type TechListProps = {
  tech: string[];
};

function TechList({ tech }: TechListProps) {
  return (
    <ul className="tech-list" aria-label="Tecnologías">
      {tech.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default TechList;
