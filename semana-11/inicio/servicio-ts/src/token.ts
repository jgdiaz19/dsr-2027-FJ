// Crea un token de laboratorio. Viene dado. Uso: node servicio-ts/src/token.ts <id> <rol> [audiencia] [vigencia]
import { SignJWT } from "jose";
import { AUDIENCIA, EMISOR } from "./identidad.ts";

const [id = "1", rol = "estudiante", audiencia = AUDIENCIA, vigencia = "2h"] =
  process.argv.slice(2);
const secreto = process.env["SECRETO"] ?? "secreto-de-laboratorio-con-32-bytes!";
console.log(
  await new SignJWT({ rol })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(EMISOR)
    .setAudience(audiencia)
    .setSubject(id)
    .setIssuedAt()
    .setExpirationTime(vigencia)
    .sign(new TextEncoder().encode(secreto)),
);
