# Guía de instalación

Termina esta guía **antes de la sesión 3 de la semana 0**. En la sesión 2 se resuelven los problemas en grupo.

| Herramienta | Mínimo | Para qué se usa | Dónde |
| --- | --- | --- | --- |
| Git | 2.40 | Control de versiones. En Windows incluye Git Bash | [git-scm.com](https://git-scm.com/downloads) |
| Docker Desktop | Docker 26, Compose 2.24 | Ejecutar varios servicios en red | [docs.docker.com](https://docs.docker.com/get-started/get-docker/) |
| Node.js | 24 (recomendado: 26 LTS) | Servicios en TypeScript | [nodejs.org](https://nodejs.org/) |
| Java (JDK) | 25 LTS | Hilos, sockets y clientes en otro lenguaje | [adoptium.net](https://adoptium.net/) |
| curl | 7.80 | Hacer peticiones y ver los mensajes | Incluido en Windows, macOS y casi todo Linux |
| Wireshark | 4 | Observar paquetes | [wireshark.org](https://www.wireshark.org/download.html) |
| VS Code | Reciente | Editor | [code.visualstudio.com](https://code.visualstudio.com/) |

## Por sistema

**Windows.** Docker Desktop necesita WSL 2: abre PowerShell como administrador, ejecuta `wsl --install` y reinicia. Si dice que la virtualización está desactivada, actívala en el BIOS. Al instalar Wireshark acepta **Npcap** y marca la opción de capturar tráfico de *loopback*. Usa Git Bash para todos los comandos del curso.

**macOS.** Elige el Docker Desktop de tu procesador: Apple Silicon o Intel. Al instalar Wireshark ejecuta también **ChmodBPF**, que viene en el mismo paquete; sin él no aparecen interfaces.

**Linux.** Puedes instalar Docker Engine con el complemento de Compose en lugar de Docker Desktop. Agrega tu usuario al grupo `docker` y vuelve a iniciar sesión. Haz lo mismo con el grupo `wireshark`.

## Comprueba

```bash
git clone https://github.com/jgdiaz19/dsr-2027-FJ.git
cd dsr-2027-FJ/semana-00
bash revisar-entorno.sh
```

La última línea debe decir `resultado: listo`. Descarga también las imágenes del curso, para no depender de la red del salón:

```bash
docker pull node:26-alpine
docker pull eclipse-temurin:25-jdk-alpine
docker pull nicolaka/netshoot
```

## Problemas frecuentes

| Síntoma | Solución |
| --- | --- |
| `motor: apagado` | Abre Docker Desktop y espera a que diga *Engine running* |
| `java` muestra otra versión | Hay varios JDK instalados. Pon el 25 primero en el `PATH` o ajusta `JAVA_HOME` |
| Instalé algo y no aparece | Cierra la terminal y abre otra |
| Tu equipo tiene 4 GB de memoria o menos | Avisa al docente en la sesión 2 para buscar una alternativa |
