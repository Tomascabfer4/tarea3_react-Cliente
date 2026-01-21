import "./App.css";
import Cabecera from "./componentes/Cabecera";
import ParteCentral from "./componentes/ParteCentral";
import Pie from "./componentes/Pie";
import JSON from "../Productos.json";

function App() {
  return (
    <>
      <Cabecera />
      <ParteCentral productos={JSON} />
      <Pie credencialesDesarrollador="Tomás Cabello Fernández - 2º DAW - 2025/2026" />
    </>
  );
}

export default App;
