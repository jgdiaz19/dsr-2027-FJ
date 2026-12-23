// Pruebas de los avisos firmados.
import { describe, expect, it } from "vitest";
import { firmar } from "./firma.ts";

const SECRETO = "whsec_MfKQ9r8GKYqrTwjUPD8ILPZIo2LaLaSw";

describe("avisos firmados", () => {
  // Este caso sirve de ejemplo y cuenta: es el vector de prueba que publica Standard Webhooks.
  it("calcula la firma del ejemplo publicado", () => {
    const ahora = new Date(1614265330 * 1000);
    const encabezados = firmar(
      "msg_p5jXN8AQM9LWM0D4loKWxJek",
      '{"test": 2432232314}',
      [SECRETO],
      ahora,
    );
    expect(encabezados["webhook-signature"]).toBe(
      "v1,g0hM9SsE+OTPJTGt/tmIKtSyZlE3uFJELVlNIOLJ1OE=",
    );
  });
});
