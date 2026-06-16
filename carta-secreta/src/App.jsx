import { useState } from "react";
import Particles from "./components/Particles";
import Welcome from "./components/Welcome";
import Letter from "./components/Letter";
import Stats from "./components/Stats";
import MiniGame from "./components/MiniGame";
import SecretReveal from "./components/SecretReveal";
import SecretLetter from "./components/SecretLetter";
import Final from "./components/Final";
import data from "./data";

export default function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div className="relative min-h-screen bg-[#0d0a14] overflow-hidden">
      <Particles />
      {screen === "welcome"  && <Welcome onNext={() => setScreen("letter1")} />}
      {screen === "letter1"  && <Letter text={data.letter1} buttonLabel="Continúa, aún no termina 🤭" onNext={() => setScreen("stats")} />}
      {screen === "stats"    && <Stats onNext={() => setScreen("game")} />}
      {screen === "game"     && <MiniGame onCatch={() => setScreen("reveal")} />}
      {screen === "reveal"   && <SecretReveal onOpen={() => setScreen("secret")} />}
      {screen === "secret"   && <SecretLetter onNext={() => setScreen("final")} />}
      {screen === "final"    && <Final onReset={() => setScreen("welcome")} />}
    </div>
  );
}   