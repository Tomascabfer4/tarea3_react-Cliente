import React from "react";

export default function ParteCentral(props) {
  return (
    <main>
      {props.productos.map((producto, indice) => (
        <div key={indice}>
          <h2>{producto.nombre}</h2>
          <img src={producto.imagen} alt={producto.nombre} />
          <p>{producto.caracteristicas.precio}</p>
          <p>{producto.caracteristicas.modelo}</p>
        </div>
      ))}
    </main>
  );
}
