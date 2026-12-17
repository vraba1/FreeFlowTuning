import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Dejavnost from "./pages/Dejavnost";
import Informacije from "./pages/Informacije";
import Kontakt from "./pages/Kontakt";
import "./App.css";

function App() {
  const [stran, setStran] = useState("domov");

  return (
    <>
      <header className="glava">
        <h1>FREEFLOW TUNING</h1>
        <p className="podnaslov">Dva prijatelja. Ena strast. Avtomobili.</p>
      </header>

      <Navbar stran={stran} setStran={setStran} />

      <main>
        {stran === "domov" && <Home setStran={setStran} />}
        {stran === "dejavnost" && <Dejavnost />}
        {stran === "informacije" && <Informacije setStran={setStran} />}
        {stran === "kontakt" && <Kontakt />}
      </main>

      <Footer />
    </>
  );
}

export default App;