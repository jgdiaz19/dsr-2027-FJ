#!/usr/bin/env bash
# Verificador de la práctica 0 · Semana 0 · Desarrollo de Sistemas en Red (LIS UV)
# Uso: guarda este archivo dentro de tu repositorio dsr-p00 y ejecuta:  bash verificar.sh
# Construye y levanta tus contenedores, y hace peticiones entre ellos. No cambia archivos ni commits.
# Con --json imprime el resultado en formato JSON (lo usa la calificación del curso).

JSON=0; [ "$1" = "--json" ] && JSON=1
if ! git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  echo "Esta carpeta no es un repositorio de Git. Entra a la carpeta de dsr-p00 y vuelve a ejecutar el script."; exit 1
fi
cd "$(git rev-parse --show-toplevel)" || exit 1
git fetch --quiet --prune origin 2>/dev/null
RAMA="fix/sede-sur"
# La calificación clona el repositorio en main: se coloca en la rama de la entrega.
if [ "$JSON" = 1 ] && git rev-parse --verify -q "origin/$RAMA" >/dev/null; then git checkout --quiet --detach "origin/$RAMA"; fi

puntos=0; resultados=()
registra() { # $1 número, $2 ok(1/0), $3 descripción, $4 pista
  if [ "$2" = 1 ]; then puntos=$((puntos+1)); resultados+=("$1|1|$3|"); else resultados+=("$1|0|$3|$4"); fi
}

# 1. Repositorio publicado en GitHub
ok=0
[[ "$(git config --get remote.origin.url)" == *github.com* || -n "$VERIFICAR_LOCAL" ]] && git cat-file -e origin/main:compose.yaml 2>/dev/null && ok=1
registra 1 $ok "Repositorio en GitHub con los archivos de inicio en main" "Copia los archivos de semana-00/inicio, haz commit en main y publica con git push -u origin main."

# 2. Entorno completo
ok=0; [ -f entorno.txt ] && tr -d '\r' < entorno.txt | grep -qx 'resultado: listo' && ok=1
registra 2 $ok "entorno.txt con todas las herramientas listas" "Ejecuta bash revisar-entorno.sh, instala lo que falte y guarda la salida con > entorno.txt."

# Antes de levantar nada: el compose solo puede usar lo que la práctica necesita (sin montar carpetas del equipo).
permitido=0
if docker compose config --format json 2>/dev/null | node -e '
  const fs = require("node:fs"), path = require("node:path");
  const raiz = fs.realpathSync(process.cwd());
  const c = JSON.parse(fs.readFileSync(0, "utf8"));
  const claves = new Set(["build", "environment", "ports", "networks", "command", "entrypoint", "depends_on", "expose"]);
  const dentro = (p) => { const r = path.relative(raiz, fs.realpathSync(p)); return !r.startsWith("..") && !path.isAbsolute(r); };
  const bien = !c.secrets && !c.configs && !c.volumes &&
    Object.values(c.networks ?? {}).every((r) => !r?.external && !r?.driver) &&
    Object.values(c.services ?? {}).every((s) =>
      Object.entries(s).every(([k, v]) => claves.has(k) || v === null) && s.build &&
      Object.keys(s.build).every((k) => k === "context" || k === "dockerfile") &&
      dentro(s.build.context) && dentro(path.resolve(s.build.context, s.build.dockerfile ?? "Dockerfile")));
  process.exit(bien ? 0 : 1);
' 2>/dev/null; then permitido=1; fi

arriba=0
if [ "$permitido" = 1 ]; then
  [ "$JSON" = 1 ] || echo "Construyendo y levantando los contenedores (la primera vez tarda unos minutos)…"
  if docker compose up -d --build >/dev/null 2>&1; then
    for _ in $(seq 1 30); do   # espera a que las tres sedes terminen de iniciar
      if curl -fsS -m 3 http://localhost:8080/salud >/dev/null 2>&1 && curl -fsS -m 8 http://localhost:8080/sedes 2>/dev/null | grep -q '"norte":"ok"'; then arriba=1; break; fi
      sleep 1
    done
  fi
fi
en_centro() { docker compose exec -T centro node -e "$1" 2>/dev/null; }

# 3. Centro y Norte se responden
ok=$arriba
if [ "$permitido" = 0 ]; then p3="compose.yaml no es válido o usa opciones que la práctica no necesita (volúmenes, redes externas, imágenes sin build). Revisa docker compose config."
else p3="Revisa docker compose ps y docker compose logs. ¿El puerto 8080 de tu equipo está ocupado?"; fi
registra 3 $ok "Centro y Norte levantados, y Centro obtiene respuesta de Norte" "$p3"

# 4. El nombre «sur» se resuelve desde Centro
ok=0; [ $arriba = 1 ] && en_centro 'require("node:dns").lookup("sur", (e) => process.exit(e ? 1 : 0))' && ok=1
registra 4 $ok "Centro puede resolver el nombre «sur»" "Compara en qué redes está cada servicio: docker compose config."

# 5. Centro busca a Sur en el puerto en que Sur escucha
ok=0
if [ $arriba = 1 ]; then
  buscado=$(en_centro 'const v=(process.env.VECINAS??"").split(",").find((x)=>x.startsWith("sur=")); console.log(new URL(v.slice(4)).port||"80")')
  hex=$(printf '%04X' "${buscado:-0}" 2>/dev/null)
  escucha=$(docker compose exec -T sur sh -c 'cat /proc/net/tcp /proc/net/tcp6' 2>/dev/null | awk '$4=="0A"{print $2}')
  grep -qi ":$hex\$" <<<"$escucha" && ok=1
fi
registra 5 $ok "Centro busca a Sur en el mismo puerto en que Sur escucha" "Compara el puerto de VECINAS con el que muestra docker compose exec sur netstat -tln."

# 6. Sur acepta conexiones de otros contenedores y las tres sedes están disponibles
ok=0; [ $arriba = 1 ] && [ "$(curl -fsS -m 8 http://localhost:8080/sedes 2>/dev/null | tr -d '[:space:]')" = '{"centro":"ok","norte":"ok","sur":"ok"}' ] && ok=1
registra 6 $ok "curl http://localhost:8080/sedes muestra las tres sedes en «ok»" "En la salida de netstat -tln, observa la dirección además del puerto: 127.0.0.1 solo acepta conexiones del propio contenedor."

# 7. diagnostico.md completo
ok=0
if [ -f diagnostico.md ] && ! grep -q '(pendiente)' diagnostico.md; then
  completos=0
  for campo in 'Síntoma' 'Comando que la mostró' 'Causa' 'Corrección'; do
    [ "$(grep -cE "^- \*\*$campo:\*\* .{8,}" diagnostico.md)" -ge 3 ] && completos=$((completos+1))
  done
  [ $completos = 4 ] && ok=1
fi
registra 7 $ok "diagnostico.md con las tres causas: síntoma, comando, causa y corrección" "No cambies los nombres de los campos y sustituye cada (pendiente)."

# 8. Rama publicada, un commit fix: por causa y pull request abierto
ok=0
if punta=$(git rev-parse --verify -q "origin/$RAMA"); then
  n=$(git log --no-merges --format=%s "origin/main..origin/$RAMA" | grep -cE '^fix(\([a-z0-9-]+\))?: .+')
  { git ls-remote origin 'refs/pull/*/head' 2>/dev/null | grep -q "^$punta" || [ -n "$VERIFICAR_LOCAL" ]; } && [ "$n" -ge 3 ] && ok=1
fi
registra 8 $ok "Rama $RAMA publicada con al menos tres commits «fix:» y pull request abierto" "Un commit por cada causa corregida. Publica la rama y abre el PR hacia main; no lo fusiones."

[ "$JSON" = 1 ] && docker compose down --rmi local --volumes --timeout 2 >/dev/null 2>&1

if [ "$JSON" = 1 ]; then
  printf '{"puntos":%d,"total":8,"tareas":[' "$puntos"
  sep=""; for r in "${resultados[@]}"; do IFS='|' read -r n o d p <<<"$r"; printf '%s{"n":%s,"ok":%s}' "$sep" "$n" "$([ "$o" = 1 ] && echo true || echo false)"; sep=","; done
  echo ']}'
else
  echo; echo "Práctica 0 · tres sedes en red"; echo
  for r in "${resultados[@]}"; do
    IFS='|' read -r n o d p <<<"$r"
    if [ "$o" = 1 ]; then echo "  [✔] $n. $d"; else echo "  [✘] $n. $d"; echo "        → $p"; fi
  done
  echo; echo "Resultado: $puntos de 8"
  if [ -n "$(git status --porcelain)" ]; then echo "Aviso: tienes cambios sin commit; la calificación solo ve lo que está en GitHub."; fi
fi
