type ClockProps = {
  serverTime: string;
};

export default function Clock({ serverTime }: ClockProps) {
  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid gray",
        marginBottom: "20px",
        borderRadius: "8px"
      }}
    >
      <h2>Hora renderizada en el servidor</h2>

      <p>{serverTime}</p>
    </div>
  );
}