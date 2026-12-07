import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config.js";
import "./ListaEquipos.css";

const ListaEquipos = ({ equipoSeleccionado, onSeleccionarEquipo }) => {
  const [equipos, setEquipos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const fetchEquipos = async () => {
    const querySnapshot = await getDocs(collection(db, "equipos"));
    const listaEquipos = [];
    querySnapshot.forEach((doc) => {
      listaEquipos.push({ id: doc.id, ...doc.data() });
    });
    return listaEquipos;
  };

  const cargarEquipos = async () => {
    try {
      setCargando(true);
      setError(null);
      const listaEquipos = await fetchEquipos();
      setEquipos(listaEquipos);
    } catch (err) {
      console.error("Error al consultar la colección equipos:", err);
      setError(
        "No se pudieron cargar los equipos. Verifica las reglas o conexión de Firestore."
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    let activo = true;

    const iniciarCarga = async () => {
      try {
        const listaEquipos = await fetchEquipos();
        if (activo) {
          setEquipos(listaEquipos);
          setError(null);
        }
      } catch (err) {
        console.error("Error al consultar la colección equipos:", err);
        if (activo) {
          setError(
            "No se pudieron cargar los equipos. Verifica las reglas o conexión de Firestore."
          );
        }
      } finally {
        if (activo) {
          setCargando(false);
        }
      }
    };

    iniciarCarga();

    return () => {
      activo = false;
    };
  }, []);

  const obtenerClaseEstado = (estado = "") => {
    const normalizado = estado.toLowerCase();
    if (normalizado.includes("disponible")) return "estado-disponible";
    if (normalizado.includes("prestado") || normalizado.includes("ocupado")) {
      return "estado-prestado";
    }
    return "estado-otro";
  };

  return (
    <section className="panel-equipos" aria-labelledby="titulo-catalogo">
      <div className="panel-header">
        <div>
          <h2 id="titulo-catalogo">Catálogo de Equipos</h2>
          <p className="panel-subtitulo">
            Consulta los equipos del laboratorio y selecciona uno para solicitar su préstamo.
          </p>
        </div>
        <span className="contador-badge">
          {equipos.length} {equipos.length === 1 ? "equipo" : "equipos"}
        </span>
      </div>

      {cargando && (
        <div className="estado-mensaje">
          <span className="spinner" aria-hidden="true"></span>
          <p>Cargando equipos desde Firestore...</p>
        </div>
      )}

      {!cargando && error && (
        <div className="estado-mensaje estado-error" role="alert">
          <p>{error}</p>
          <button type="button" className="btn-reintentar" onClick={cargarEquipos}>
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && equipos.length === 0 && (
        <div className="estado-mensaje">
          <p>
            No hay equipos registrados en la colección <code>equipos</code>. Agrega 3 o 4
            documentos en Firebase Console con los campos <code>nombre</code>,{" "}
            <code>categoria</code> y <code>estado</code>.
          </p>
        </div>
      )}

      {!cargando && !error && equipos.length > 0 && (
        <div className="grid-equipos">
          {equipos.map((equipo) => {
            const estaSeleccionado = equipoSeleccionado?.id === equipo.id;

            return (
              <article
                key={equipo.id}
                className={`tarjeta-equipo ${estaSeleccionado ? "seleccionada" : ""}`}
              >
                <div className="tarjeta-top">
                  <span className="categoria-tag">
                    {equipo.categoria || "Sin categoría"}
                  </span>
                  <span className={`estado-pill ${obtenerClaseEstado(equipo.estado)}`}>
                    {equipo.estado || "Sin estado"}
                  </span>
                </div>

                <h3 className="equipo-nombre">{equipo.nombre || "Equipo sin nombre"}</h3>

                <div className="tarjeta-footer">
                  {estaSeleccionado && (
                    <span className="indicador-seleccionado">Seleccionado</span>
                  )}
                  <button
                    type="button"
                    className={`btn-seleccionar ${estaSeleccionado ? "activo" : ""}`}
                    onClick={() => onSeleccionarEquipo(equipo)}
                  >
                    Seleccionar para préstamo
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ListaEquipos;
