import React from "react";
import Boton from "./Boton";

export default function Cabecera() {
  return (
    <header>
      <h1>WEB EN REACT</h1>
      <Boton value="Comprar" />
      <Boton value="Eliminar" />
      <Boton value="Mostrar" />
    </header>
  );
}
