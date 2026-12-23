// Envía datagramas:  node emisor.ts <dirección> <texto>     |     node emisor.ts <dirección> --rafaga 5000
import { createSocket } from "node:dgram";

const [destino = "uno", texto = "hola", cuantos = "5000"] = process.argv.slice(2);
const socket = createSocket("udp4");
socket.bind(() => {
  socket.setBroadcast(true); // sin este permiso, el sistema rechaza las direcciones de broadcast
  const total = texto === "--rafaga" ? Number(cuantos) : 1;
  let faltan = total;
  for (let i = 1; i <= total; i++) {
    const mensaje = total === 1 ? texto : `rafaga ${String(i)} ${"x".repeat(1000)}`;
    socket.send(mensaje, 4300, destino, (error) => {
      if (error) console.error(error.message);
      faltan -= 1;
      if (faltan > 0) return;
      console.log(`${String(total)} enviados a ${destino}; nadie confirma que llegaron`);
      socket.close();
    });
  }
});
