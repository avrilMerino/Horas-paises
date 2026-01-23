import { useEffect, useState } from "react";
import Boton from "./componentes/Boton";

const DIF = {
  España: 0,
  Portugal: -1,
  Australia: 8,
  Argentina: -4,
};

function App() {
  const [paisSeleccionado, setPaisSeleccionado] = useState("España");
  const [hora, setHora] = useState("");

  useEffect(() => {
    const intervalo = setInterval(() => {
      const ahoraEspaña = new Date(); // tu PC (en España) = hora base
      const ms = ahoraEspaña.getTime() + DIF[paisSeleccionado] * 60 * 60 * 1000;
      const horaPais = new Date(ms);

      setHora(
        horaPais.toLocaleTimeString("es-ES", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);

    return () => clearInterval(intervalo);
  }, [paisSeleccionado]);

  return (
    <div>
      <h1>Reloj por país</h1>

      <p className="hora">{hora}</p>
      <p className="info">País seleccionado: {paisSeleccionado}</p>

      <div className="botones">
        <Boton texto="Portugal" onClick={() => setPaisSeleccionado("Portugal")} />
        <Boton texto="Australia" onClick={() => setPaisSeleccionado("Australia")} />
        <Boton texto="Argentina" onClick={() => setPaisSeleccionado("Argentina")} />
      </div>
    </div>
  );
}

export default App;
