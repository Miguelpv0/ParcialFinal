import { useState } from "react";
import ListaEquipos from "./components/ListaEquipos.jsx";
import FormularioPrestamo from "./components/FormularioPrestamo.jsx";
import "./App.css";

const App = () => {
  const [equipoSeleccionado, setEquipoSeleccionado] = useState(null);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-contenido">
          <span className="header-curso">Programación Web · Laboratorio de Redes y Hardware</span>
          <h1>Sistema de Préstamo Rápido de Equipos</h1>
          <p>
            Consulta los equipos disponibles en Firestore y registra tu solicitud de préstamo
            en clase.
          </p>
        </div>
      </header>

      <main className="app-main">
        <ListaEquipos
          equipoSeleccionado={equipoSeleccionado}
          onSeleccionarEquipo={setEquipoSeleccionado}
        />

        <FormularioPrestamo
          equipoSeleccionado={equipoSeleccionado}
          onLimpiarSeleccion={() => setEquipoSeleccionado(null)}
        />
      </main>
    </div>
  );
};

export default App;
