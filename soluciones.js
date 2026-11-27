// ============================================================
// DAM2 - ACCESO A DATOS
// PRÁCTICA MONGODB - TIENDA ONLINE
// ============================================================
// Nombre: Adam Moises Perez De Andrade
// Fecha: 26/11/2026
//
// Escribe debajo de cada enunciado la consulta correspondiente.
// Utiliza la chuleta de MongoDB como referencia.
// ============================================================

// BLOQUE 1. EXPLORACIÓN DE LA BASE DE DATOS
// ============================================================

// 1. Muestra todas las bases de datos disponibles.

show dbs

// 2. Selecciona la base de datos `tienda`.

use tienda

// 3. Lista todas sus colecciones.

show collections

// 4. Averigua cuántos documentos tiene cada colección.

db.productos.find().count()

// 5. Muestra todos los productos registrados.

db.productos.find()

// 6. Obtén un único producto.

db.productos.findOne({codigo: 'P008'})

// 7. Descubre qué categorías de productos existen.

db.productos.distinct('categoria')

// 8. Muestra únicamente el nombre y el precio de todos los
// productos, sin mostrar su _id.

db.productos.find({}, { nombre: 1, precio: 1, _id: 0 })

// BLOQUE 2. CONSULTAS Y FILTROS
// ============================================================

// 9. Busca todos los productos de informática.

db.productos.aggregate([
    {
        $lookup: {
            from: 'categorias',
            localField: 'categoriaId',
            foreignField: '_id',
            as: 'categoria'
        }
    },
    {
        $match: {
            'categoria.nombre': 'Informática'
        }
    }
])

// 10. Encuentra los productos cuyo precio sea superior a 100 €.

db.productos.find({ precio: { $gt: 100 } })

// 11. Busca los productos que cuestan entre 50 € y 500 €,
// ambos incluidos.

db.productos.find({ precio: { $gte: 50, $lte: 500 } })

// 12. Localiza los productos que no tienen stock.

db.productos.find({ stock: 0 })

// 13. Encuentra los productos con stock superior a 10 unidades
// y precio inferior a 100 €.

db.productos.find({ stock: { $gt: 10 }, precio: { $lt: 100 } })

// 14. Busca productos pertenecientes a las categorías
// `audio` o `movil`.

db.productos.find({categoria: { $in: ["audio", "movil"] } })

// 15. Encuentra los productos que no pertenecen
// a la categoría `informatica`.

db.productos.find({ categoria: { $ne: "informatica" } })

// 16. Busca productos que cuesten menos de 30 € o tengan
// más de 50 unidades en stock.

db.productos.find({$or: [{ precio: {$lt: 30 }}, {stock: {$gt: 50}}]})

// 17. Encuentra productos cuyo precio no sea superior a 100 €.

db.productos.find({precio: { $not: {$gt: 100}}})

// 18. Localiza todos los productos cuyo nombre contenga
// la palabra `móvil`, sin distinguir mayúsculas de minúsculas.

db.productos.find({ nombre: { $regex: 'móvil', $options: 'i' } })

// BLOQUE 3. CAMPOS, TIPOS Y ORDENACIÓN
// ============================================================

// 19. Encuentra los productos que tienen el campo `descuento`.

db.productos.find({ descuento: { $exists: true } })

// 20. Busca los productos que no tienen descuento definido.

db.productos.find({ descuento: { $exists: false } })

// 21. Comprueba qué productos tienen el precio almacenado
// como número.

db.productos.find({ precio: { $type: 'number' } })

// 22. Encuentra los productos cuyo precio de venta
// sea superior a su coste.

db.productos.find({ $expr: { $gt: ["$precio", "$coste"] } })

// 23. Ordena los productos del más barato al más caro.

db.productos.find().sort({ precio: 1 })  

// 24. Obtén los tres productos más caros.

db.productos.find().sort({ precio: -1 }).limit(3)

// 25. Muestra los tres productos más baratos que tengan stock.

db.productos.find({ stock: { $gt: 0 } }).sort({ precio: 1 }).limit(3)

// 26. Implementa una paginación que muestre tres productos
// por página, ordenados por _id.
// Obtén las páginas 1, 2 y 3.

db.productos.aggregate([
  { $sort: { _id: 1 } },
  {
    $facet: {
      pagina1: [{ $skip: 0 }, { $limit: 3 }],
      pagina2: [{ $skip: 3 }, { $limit: 3 }],
      pagina3: [{ $skip: 6 }, { $limit: 3 }]
    }
  }
])

// BLOQUE 4. INSERCIÓN Y ACTUALIZACIÓN
// ============================================================
// IMPORTANTE: trabaja sobre una colección de prácticas.

// 27. Inserta un producto nuevo con código, nombre, categoría,
// precio, coste, stock y etiquetas.

db.productos.insertOne({codigo:'P999', nombre: 'Mayonesa', categoria: 'Comida', precio: 5.99, coste: 3.57, stock: 4, etiquetas: ['nuevo', 'cocina']})

// 28. Inserta cinco productos adicionales en una única operación.

db.productos.insertMany([
    {codigo:'P998', nombre: 'Atún', categoria: 'Comida', precio: 6.99, coste: 3.57, stock: 6, etiquetas: ['nuevo', 'cocina']},
    {codigo:'P997', nombre: 'TV QD Oled', categoria: 'Tecnología', precio: 1000.59, coste: 360.58, stock: 10, etiquetas: ['nuevo', 'chillout']},
    {codigo:'P996', nombre: 'Teclado inalámbrico ACER', categoria: 'Informática', precio: 50.50, coste: 15.33, stock: 4, etiquetas: ['nuevo', 'gaming']},
    {codigo:'P995', nombre: 'Optimus Prima', categoria: 'Juguete', precio: 5.99, coste: 3.57, stock: 8, etiquetas: ['nuevo', 'infantil']},
    {codigo:'P994', nombre: 'Opel Corsa', categoria: 'Vehículos', precio: 1500.98, coste: 556.78, stock: 1, etiquetas: ['usado', 'vehiculo']}
])

// 29. Cambia el precio de uno de los productos insertados.

db.productos.updateOne({ nombre: 'Atún' }, { $set: { precio: 14 } })

// 30. Incrementa en 20 unidades su stock.

db.productos.updateOne({ nombre: 'Atún' }, { $set: { stock: 2 } })

// 31. Reduce el precio de todos los productos de una categoría
// multiplicándolo por 0.9.

db.productos.updateMany({categoria: 'comida'}, {$set: {precio: 0.9}})

// 32. Añade un campo `activo` con valor true
// a todos los productos.

db.productos.updateMany({}, {$set: {activo: true}}, {upsert: true})

// 33. Cambia el nombre del campo `activo` por `disponible`.

db.productos.updateMany({}, { $rename: { activo: 'disponible' } })

// 34. Elimina el campo `disponible` de un producto.

db.productos.updateOne({nombre: 'Atún'}, {$unset: {disponible: ''}})

// 35. Realiza una operación upsert sobre un producto
// con código `P999`.
// Si existe, actualízalo; si no, insértalo.

db.productos.updateOne({nombre: 'Atún'}, {$set: {disponible: true}}, {upsert: true}) //Vuelvo a ponerle ese campo porque ya existe un P999 que cree antes

// 36. Sustituye completamente uno de los documentos de prueba,
// conservando su _id.

db.productos.replaceOne(
  { nombre: "Atún" }, 
  {
    nombre: "Atún en aceite de oliva",
    precio: 3.10,
    marca: "Calvo"
  }
)

// BLOQUE 5. ELIMINACIÓN
// ============================================================

// 37. Elimina un producto concreto utilizando su código.

db.productos.deleteOne({codigo: 'P999'})

// 38. Elimina todos los productos de prueba cuyo stock sea cero.

db.productos.deleteMany({ stock: 0 })

// 39. Crea una colección temporal, inserta varios documentos
// y vacíala sin eliminar la colección.

db.aviones.insertMany([
  { modelo: "Boeing 737", capacidad: 189, aerolinea: "Iberia" },
  { modelo: "Airbus A320", capacidad: 180, aerolinea: "Vueling" }
])

// 40. Elimina completamente la colección temporal.

db.aviones.drop()

// BLOQUE 6. ARRAYS Y DOCUMENTOS ANIDADOS
// ============================================================

// 41. Busca todos los productos que tengan la etiqueta `gaming`.

// 42. Encuentra productos que tengan simultáneamente
// las etiquetas `gaming` y `oficina`.

// 43. Busca productos que tengan exactamente dos etiquetas.

// 44. Añade una etiqueta `destacado` a un producto.

// 45. Intenta añadir de nuevo `destacado`, evitando duplicados.

// 46. Elimina la etiqueta `destacado`.

// 47. Añade varias etiquetas en una única operación.

// 48. Añade al producto P001 dos valoraciones,
// cada una con usuario y nota.

// 49. Busca productos con alguna valoración
// de nota igual o superior a 4.

// 50. Busca productos que tengan una valoración realizada
// por `ana` con nota superior o igual a 4.
// Ambas condiciones deben cumplirse en la misma valoración.

// 51. Modifica la nota de una valoración concreta
// dentro del array.

// 52. Incrementa en una unidad las notas de todas
// las valoraciones de un producto de prueba,
// sin superar el valor máximo permitido.
