import repo from './repositories/BibliotecaRepository.js';

async function ejecutarPruebas() {
  console.log("--- INICIANDO PRUEBAS DEL SISTEMA DE BIBLIOTECA ---\n");

  try {
    // 1. Listar libros activos con sus autores (Verificación de prevención N+1)
    console.log("📚 1. Listando libros activos y sus autores...");
    const libros = await repo.obtenerLibrosActivos();
    libros.forEach(l => {
      const autores = l.Autors.map(a => `${a.nombre} ${a.apellido}`).join(', ');
      console.log(` - Libro: "${l.titulo}" | Stock: ${l.copias_disponibles} | Autor(es): [${autores}]`);
    });

    console.log("\n--------------------------------------------------\n");

    // 2. Intentar prestar un libro sin stock (Debe fallar por validación R6)
    console.log("🔒 2. Probando validación: Intentando prestar libro con stock 0...");
    try {
      // El libro ID 5 ("El amor en los tiempos del cólera") se inicializó con stock 0
      await repo.registrarPrestamo(1, 5); 
    } catch (err) {
      console.log(`✔ Capturado con éxito: [ERROR esperado] -> ${err.message}`);
    }

    console.log("\n--------------------------------------------------\n");

    // 3. Registrar un nuevo préstamo válido (Transacción y decremento)
    console.log("🔄 3. Registrando un nuevo préstamo válido (Usuario 1 toma Libro 3)...");
    const nuevoPrestamo = await repo.registrarPrestamo(1, 3);
    console.log(`✔ Préstamo creado con ID: ${nuevoPrestamo.id}. Fecha límite: ${nuevoPrestamo.fecha_devolucion_esp}`);
    
    // Verificar que bajó el stock del libro 3
    const librosPostPrestamo = await repo.obtenerLibrosActivos();
    const libro3 = librosPostPrestamo.find(l => l.id === 3);
    console.log(`📊 Stock actualizado de "${libro3.titulo}": ${libro3.copias_disponibles} copias.`);

    console.log("\n--------------------------------------------------\n");

    // 4. Consultar todos los préstamos activos
    console.log("🔍 4. Consultando préstamos actualmente activos (sin devolver)...");
    const activos = await repo.obtenerPrestamosActivos();
    activos.forEach(p => {
      console.log(` - Préstamo ID ${p.id}: "${p.libro.titulo}" asignado a <${p.usuario.email}>`);
    });

    console.log("\n--------------------------------------------------\n");

    // 5. Registrar devolución
    console.log(`↩ 5. Procesando devolución del préstamo ID: ${nuevoPrestamo.id}...`);
    await repo.registrarDevolucion(nuevoPrestamo.id);
    console.log("✔ Devolución registrada de manera atómica.");

    // Volver a revisar stock para asegurar que se incrementó
    const librosPostDevolucion = await repo.obtenerLibrosActivos();
    const libro3Devuelto = librosPostDevolucion.find(l => l.id === 3);
    console.log(`📊 Stock restaurado de "${libro3Devuelto.titulo}": ${libro3Devuelto.copias_disponibles} copias.`);

  } catch (error) {
    console.error("❌ Error inesperado durante la ejecución:", error);
  }
}

ejecutarPruebas();