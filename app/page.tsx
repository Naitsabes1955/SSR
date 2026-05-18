import Clock from "./components/Clock";
import Counter from "./components/Counter";

export default async function HomePage() {

  const serverTime = new Date().toLocaleTimeString();

  console.log("SSR ejecutándose:", serverTime);

  return (
    <main
      style={{
        fontFamily: "Arial",
        padding: "40px"
      }}
    >
      <h1>SSR + Hidratación en Next.js</h1>

      <p>
        La hora fue renderizada en el servidor y el contador
        se hidrata en el cliente.
      </p>

      <Clock serverTime={serverTime} />

      <Counter />
    </main>
  );
}