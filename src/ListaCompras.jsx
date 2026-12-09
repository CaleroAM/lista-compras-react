import { useState } from 'react'

function ListaCompras() {
  // estado de la lista y del texto del input
  const [productos, setProductos] = useState([])
  const [nuevoProducto, setNuevoProducto] = useState('')
  const [aviso, setAviso] = useState('')

  // agregar un producto (no deja vacíos ni repetidos)
  const agregarProducto = (e) => {
    e.preventDefault()
    const nombre = nuevoProducto.trim()
    if (nombre === '') {
      setAviso('Escribe un producto primero')
      return
    }
    if (productos.some((p) => p.nombre.toLowerCase() === nombre.toLowerCase())) {
      setAviso(`"${nombre}" ya está en la lista`)
      return
    }
    setProductos([...productos, { id: Date.now(), nombre, comprado: false }])
    setNuevoProducto('')
    setAviso('')
  }

  // eliminar: me quedo con todos menos el que tiene ese id
  const eliminarProducto = (id) => {
    setProductos(productos.filter((p) => p.id !== id))
  }

  // extra: marcar como comprado
  const marcarComprado = (id) => {
    setProductos(productos.map((p) => (p.id === id ? { ...p, comprado: !p.comprado } : p)))
  }

  const limpiarComprados = () => {
    setProductos(productos.filter((p) => !p.comprado))
  }

  const comprados = productos.filter((p) => p.comprado).length

  return (
    <div className="lista">
      <h2>🛒 Lista de Compras</h2>

      <form onSubmit={agregarProducto}>
        <input
          type="text"
          placeholder="Ej. leche, pan, huevos..."
          value={nuevoProducto}
          onChange={(e) => setNuevoProducto(e.target.value)}
        />
        <button type="submit">Agregar</button>
      </form>
      {aviso && <p className="aviso">{aviso}</p>}

      {productos.length === 0 ? (
        <p className="vacio">Tu lista está vacía, agrega algo 🙂</p>
      ) : (
        <>
          <ul>
            {productos.map((producto) => (
              <li key={producto.id} className={producto.comprado ? 'comprado' : ''}>
                <label>
                  <input
                    type="checkbox"
                    checked={producto.comprado}
                    onChange={() => marcarComprado(producto.id)}
                  />
                  {producto.nombre}
                </label>
                <button className="eliminar" onClick={() => eliminarProducto(producto.id)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
          <div className="resumen">
            <span>{comprados} de {productos.length} comprados</span>
            {comprados > 0 && <button onClick={limpiarComprados}>Quitar comprados</button>}
          </div>
        </>
      )}
    </div>
  )
}

export default ListaCompras
