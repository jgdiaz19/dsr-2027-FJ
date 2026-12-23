## Qué cambia

<!-- Una o dos frases y el issue relacionado: Closes #3 -->

## Contrato

<!-- ¿Cambia algo en contratos/? Si es así, indica si el cambio es compatible con quienes ya lo usan. Si no, escribe "Sin cambios". -->

## Cómo se probó

<!-- Pruebas nuevas o modificadas y qué ocurre cuando otro servicio no responde. -->

## Uso de IA

<!-- Obligatorio. Herramienta, para qué se usó, qué se aceptó y qué se corrigió. Si no se usó, escribe "Ninguno".
Los usos relevantes también se anotan en docs/bitacora-ia.md. -->

## Para quien revisa

<!-- Qué parte necesita más atención y cómo ejecutarla. -->

- [ ] `npm run check` y, si cambió Java, `./mvnw verify` pasan en mi máquina
- [ ] `npm run arriba` levanta el sistema y `npm run test:red` pasa
- [ ] No subí contraseñas, tokens ni datos personales
- [ ] Puedo explicar cada línea de este cambio
