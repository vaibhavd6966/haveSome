import { useState } from "react";
import Home from "./components/Home";
import BirthdayReveal from "./components/BirthdayReveal";
import FirstBirthdayMemory from "./components/FirstBirthdayMemory";
import Birthday2024 from "./components/Birthday2024";
import Birthday2025 from "./components/Birthday2025";
import Reveal2025Gift from "./components/Reveal2025Gift";
import BirthdayGiftSPL from "./components/BirthdayGiftSPL";
import MemoriesBento from "./components/MemoriesBento";
import SongDedication from "./components/SongDedication";

function App() {
  const [step, setStep] = useState("home");
  const [istep, setiStep] = useState("reveal");

  return (
    <>
      {step === "home" && <Home onContinue={() => setStep("birthday")} />}
      {step === "birthday" && <BirthdayReveal />}
      <FirstBirthdayMemory />
      <Birthday2024 />
      <Birthday2025 />



      {istep === "reveal" && <Reveal2025Gift onReveal={() => setiStep("gift")} />}
      {istep === "gift" && <BirthdayGiftSPL />}

      <MemoriesBento />
      <SongDedication />
    </>
  );
}

export default App;
