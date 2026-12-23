# Evidencia de la práctica 5

## Parte A · Unicast, broadcast y multicast

| Envío     | Destino usado | uno | dos | tres | fuera-del-grupo |
| --------- | ------------- | --- | --- | ---- | --------------- |
| Unicast   |               |     |     |      |                 |
| Broadcast |               |     |     |      |                 |
| Multicast |               |     |     |      |                 |

¿Qué recibió el contenedor que no se unió al grupo? ¿Por qué?

Ráfaga de 5000 datagramas: ¿cuántos envió el emisor?, ¿cuántos recibió cada receptor?, ¿quién avisó de
los perdidos?

## Parte C · Sedes que aparecen y desaparecen

| Acción                       | Segundos hasta que `/sedes` cambió | ¿Por qué? |
| ---------------------------- | ---------------------------------- | --------- |
| `docker compose stop norte`  |                                    |           |
| `docker compose start norte` |                                    |           |
| `docker compose kill norte`  |                                    |           |

## Conclusión

En un párrafo: ¿por qué este problema admite UDP y el servicio de la práctica 4 necesita TCP?
