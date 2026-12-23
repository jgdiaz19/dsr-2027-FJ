// Recibe datagramas en el puerto 4300. Si UNIRSE vale "si", también es miembro del grupo multicast.
import { createSocket } from "node:dgram";

const socket = createSocket({ type: "udp4", reuseAddr: true });
let rafaga = 0;

socket.on("message", (datos, origen) => {
  if (!datos.toString().startsWith("rafaga")) {
    console.log(`${origen.address}:${String(origen.port)}  ${datos.toString()}`);
    return;
  }
  rafaga += 1;
  if (rafaga === 1) {
    setTimeout(() => {
      console.log(`ráfaga: ${String(rafaga)} datagramas recibidos`);
      rafaga = 0;
    }, 3000);
  }
  // Simula trabajo: mientras tanto, los datagramas esperan en la memoria del socket y, si no caben, se pierden.
  const fin = performance.now() + 0.2;
  while (performance.now() < fin);
});

socket.bind(4300, () => {
  if (process.env["UNIRSE"] === "si") socket.addMembership("239.255.42.99");
  console.log("esperando datagramas");
});
