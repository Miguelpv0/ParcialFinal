import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config.js";
import "./FormularioPrestamo.css";

const FormularioPrestamo = ({ equipoSeleccionado, onLimpiarSeleccion }) => {
  const [nombreEstudiante, setNombreEstudiante] = useState("");
  const [codigoEstudiante, setCodigoEstudiante] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [alerta, setAlerta] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!equipoSeleccionado) {
      setAlerta({
        tipo: "error",
        mensaje: "Primero debes seleccionar un equipo del catálogo.",
      });
      return;
    }

    const nombreLimpio = nombreEstudiante.trim();
    const codigoLimpio = codigoEstudiante.trim();

    if (!nombreLimpio || !codigoLimpio) {
      setAlerta({
        tipo: "error",
        mensaje: "Por favor completa el nombre y el código del estudiante.",
      });
      return;
    }

    try {
      setEnviando(true);
      setAlerta(null);

      await addDoc(collection(db, "prestamos"), {
        equipoId: equipoSeleccionado.id,
        equipoNombre: equipoSeleccionado.nombre || "",
        nombreEstudiante: nombreLimpio,
        codigoEstudiante: codigoLimpio,
        fecha: serverTimestamp(),
      });

      setAlerta({
        tipo: "success",
        mensaje: `Préstamo registrado con éxito para "${equipoSeleccionado.nombre}" a nombre de ${nombreLimpio}.`,
      });
      setNombreEstudiante("");
      setCodigoEstudiante("");
      if (onLimpiarSeleccion) {
        onLimpiarSeleccion();
      }
    } catch (err) {
      console.error("Error al guardar el préstamo:", err);
      setAlerta({
        tipo: "error",
        mensaje: "Ocurrió un error al registrar el préstamo en Firestore.",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <aside className="panel-formulario" aria-labelledby="titulo-formulario">
      <div className="panel-header">
        <div>
          <h2 id="titulo-formulario">Solicitud de Préstamo</h2>
          <p className="panel-subtitulo">
            Registra tus datos para reservar el equipo seleccionado.
          </p>
        </div>
      </div>

      {alerta && (
        <div
          className={`alerta-confirmacion ${
            alerta.tipo === "success" ? "alerta-exito" : "alerta-error"
          }`}
          role="alert"
        >
          <span>{alerta.mensaje}</span>
          <button
            type="button"
            className="alerta-cerrar"
            onClick={() => setAlerta(null)}
            aria-label="Cerrar alerta"
          >
            ×
          </button>
        </div>
      )}

      {!equipoSeleccionado ? (
        <div className="sin-seleccion">
          <p className="sin-seleccion-titulo">Ningún equipo seleccionado</p>
          <p className="sin-seleccion-texto">
            Haz clic en <strong>"Seleccionar para préstamo"</strong> en cualquier tarjeta
            del catálogo para habilitar el formulario.
          </p>
        </div>
      ) : (
        <form className="formulario-prestamo" onSubmit={handleSubmit}>
          <div className="equipo-resumen">
            <span className="resumen-etiqueta">Equipo seleccionado</span>
            <strong className="resumen-nombre">{equipoSeleccionado.nombre}</strong>
            <span className="resumen-meta">
              {equipoSeleccionado.categoria || "Laboratorio"} ·{" "}
              {equipoSeleccionado.estado || "Disponible"}
            </span>
          </div>

          <div className="campo-grupo">
            <label htmlFor="nombreEstudiante">Nombre del estudiante</label>
            <input
              id="nombreEstudiante"
              type="text"
              placeholder="Ej. María Fernanda Gómez"
              value={nombreEstudiante}
              onChange={(e) => setNombreEstudiante(e.target.value)}
              disabled={enviando}
              required
            />
          </div>

          <div className="campo-grupo">
            <label htmlFor="codigoEstudiante">Código del estudiante</label>
            <input
              id="codigoEstudiante"
              type="text"
              placeholder="Ej. 202410045"
              value={codigoEstudiante}
              onChange={(e) => setCodigoEstudiante(e.target.value)}
              disabled={enviando}
              required
            />
          </div>

          <div className="acciones-formulario">
            {onLimpiarSeleccion && (
              <button
                type="button"
                className="btn-secundario"
                onClick={onLimpiarSeleccion}
                disabled={enviando}
              >
                Cancelar
              </button>
            )}
            <button type="submit" className="btn-enviar" disabled={enviando}>
              {enviando ? "Registrando..." : "Registrar préstamo"}
            </button>
          </div>
        </form>
      )}
    </aside>
  );
};

export default FormularioPrestamo;
