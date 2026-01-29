function calcularEdad() {
  const fechaInput = document.getElementById("fechaNacimiento").value;
  const resultado = document.getElementById("resultado");

  if (!fechaInput) {
    resultado.innerHTML = "⚠️ Por favor, selecciona una fecha.";
    return;
  }

  const nacimiento = new Date(fechaInput + "T00:00:00");
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  // Cálculo de días totales
  const totalDiasVividos = Math.floor((hoy - nacimiento) / (1000 * 60 * 60 * 24));

  // Cálculo desglosado
  let anios = hoy.getFullYear() - nacimiento.getFullYear();
  let meses = hoy.getMonth() - nacimiento.getMonth();
  let dias = hoy.getDate() - nacimiento.getDate();

  if (dias < 0) {
    meses--;
    dias += new Date(hoy.getFullYear(), hoy.getMonth(), 0).getDate();
  }
  if (meses < 0) {
    anios--;
    meses += 12;
  }

  // Mostrar resultado
  resultado.innerHTML = `
    <strong>Edad:</strong> ${anios} años, ${meses} meses y ${dias} días.<br>
    <strong>Total:</strong> ${totalDiasVividos.toLocaleString()} días vividos.
  `;

  // ¡LANZAR CONFETI!
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#1a73e8', '#f4b400', '#db4437', '#0f9d58']
  });
}
