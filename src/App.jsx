
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <header className="glava">
        <h1>FREEFLOW TUNING</h1>
        <p className="podnaslov">
          Dva prijatelja. Ena strast. Avtomobili.
        </p>
      </header>

      <Navbar />

      <Home />

      <Footer />
    </>
  );
}

export default App;
