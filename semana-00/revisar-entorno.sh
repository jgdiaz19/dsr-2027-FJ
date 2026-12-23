#!/usr/bin/env bash
# Revisa las herramientas del curso · Semana 0 · Desarrollo de Sistemas en Red (LIS UV)
# Uso: bash revisar-entorno.sh                 muestra el resultado
#      bash revisar-entorno.sh > entorno.txt   lo guarda para la práctica 0
# No imprime tu nombre de usuario, tu correo ni rutas de tu equipo.

faltan=0
revisa() { # $1 herramienta, $2 versión encontrada, $3 versión mínima
  local estado="listo"
  if [ -z "$2" ]; then estado="falta instalar"; faltan=$((faltan+1))
  elif [ "$(printf '%s\n%s\n' "$3" "$2" | sort -V | head -1)" != "$3" ]; then estado="actualizar (mínimo $3)"; faltan=$((faltan+1)); fi
  printf '%s: %s · %s\n' "$1" "${2:-no encontrada}" "$estado"
}
numero() { grep -oE '[0-9]+(\.[0-9]+)*' | head -1; }

echo "sistema: $(uname -s | cut -d- -f1) $(uname -m)"
revisa git     "$(git --version 2>/dev/null | numero)" 2.40
revisa curl    "$(curl --version 2>/dev/null | head -1 | numero)" 7.80
revisa node    "$(node --version 2>/dev/null | numero)" 24
revisa java    "$(java -version 2>&1 | grep -E 'version "' | numero)" 25
revisa docker  "$(docker --version 2>/dev/null | numero)" 26
revisa compose "$(docker compose version --short 2>/dev/null | numero)" 2.24
if docker info >/dev/null 2>&1; then echo "motor: activo · listo"
else echo "motor: apagado · abre Docker Desktop y espera a que inicie"; faltan=$((faltan+1)); fi
if [ "$faltan" -eq 0 ]; then echo "resultado: listo"; else echo "resultado: faltan $faltan"; fi
