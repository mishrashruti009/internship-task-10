interface Props {
  title: string;
  value: number;
}

export default function StatsCard({ title, value }: Props) {
  return (
    <div
      style={{
        background: "white",
        padding: "30px",
        width: "220px",
        borderRadius: "20px",
        boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          color: "#1B365D",
        }}
      >
        {value}
      </h1>
    </div>
  );
}