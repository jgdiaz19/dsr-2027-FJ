# SEDES/1: anuncios de sedes por multicast

Cada sede anuncia que está activa. Quien escucha arma su propia lista; no hay un servidor central.

- Transporte: **UDP multicast**, grupo `239.255.42.99`, puerto `4299`.
- Un anuncio ocupa **un datagrama** de 512 bytes como máximo, en UTF-8, sin salto de línea.
- Los campos van en este orden, separados por un espacio:

```text
SEDES/1 AQUI norte 7070 1772380800 15
```

| Campo     | Ejemplo      | Valores admitidos                                             |
| --------- | ------------ | ------------------------------------------------------------- |
| Versión   | `SEDES/1`    | Solo este valor                                               |
| Tipo      | `AQUI`       | `AQUI` o `ADIOS`                                              |
| Sede      | `norte`      | De 1 a 30 letras minúsculas, dígitos o guiones                |
| Puerto    | `7070`       | Entero de 1 a 65535                                           |
| Arranque  | `1772380800` | Segundos desde 1970 en que inició el proceso. Entero positivo |
| Secuencia | `15`         | Entero positivo. Empieza en 1 y aumenta en cada anuncio       |

La dirección de la sede no viaja en el texto: es la dirección de origen del datagrama.

## Reglas

1. Una sede envía `AQUI` cada segundo y `ADIOS` una vez, al terminar en orden.
2. Un datagrama que no cumple el formato se ignora.
3. UDP puede entregar un anuncio dos veces o fuera de orden. Dentro del mismo arranque, solo cuenta un
   anuncio con secuencia **mayor** que la última aceptada; los demás no cambian nada.
4. Un arranque **mayor** significa que la sede se reinició: reemplaza lo anterior con cualquier secuencia.
   Un arranque menor se ignora.
5. Una sede deja de estar activa cuando pasan **más** de `VIGENCIA_MS` (3500 ms) sin un anuncio
   aceptado, o al aceptar su `ADIOS`.
6. Un `AQUI` atrasado, anterior al `ADIOS`, no vuelve a activar la sede.
