# Progreso del aprendizaje CI/CD

**Etapa actual:** 7 — Buenas prácticas 🔄

## Etapa 1 — App mínima
**Qué hicimos**
- App Node.js (ES modules) con una calculadora: `src/calculadora.js`.
- 3 tests unitarios con **Vitest**: `tests/calculadora.test.js`.
- Linter **ESLint** (flat config): `eslint.config.js`.
- Scripts en `package.json`: `npm test`, `npm run lint`, `npm start`.

**Lo aprendido**
- CI = ejecutar automáticamente las mismas comprobaciones que hago en local. Primero tienen que funcionar en local con un solo comando.
- Tests → ¿el código *funciona*? Linter → ¿el código *está bien escrito*?
- Un comando que falla devuelve un *exit code* distinto de 0. Así es como el CI sabrá que algo falló.
- `package-lock.json` fija las versiones exactas de las dependencias y se sube al repo. `node_modules/` no se sube.

**Mini ejercicio**
- [x] Añadir `multiplicar(a, b)` con su test.
- [x] Romper el lint a propósito y ver el error.

## Etapa 2 — CI básico
**Qué hicimos**
- Workflow `.github/workflows/ci.yml`: en cada push y pull request ejecuta checkout → Node 22 → `npm ci` → lint → tests.

**Lo aprendido**
- Vocabulario: *workflow* (archivo) → *jobs* (máquinas) → *steps* (comandos `run:` o acciones `uses:`).
- El runner es una máquina **limpia** en cada ejecución: no tiene nada instalado de antemano. Por eso hay que hacer checkout e instalar todo.
- `npm ci` en vez de `npm install`: instala exactamente lo que dice `package-lock.json`, falla si el lock no cuadra con `package.json` y nunca lo modifica.
- Si un step falla (exit code ≠ 0), los siguientes no se ejecutan y el run queda en rojo ❌.

**Fallo provocado**
- [x] Romper un test, hacer push, leer el log en Actions y arreglarlo.
- [x] (Extra) Error de sintaxis YAML a propósito: el run falla sin ejecutar ningún step.

**Mini ejercicio**
- [x] Añadir un step que imprima las versiones de Node y npm.
- [x] Hacer que el workflow solo corra con push a `main` (y en todos los PR).

**Errores que cometí (y aprendí)**
- Dos `run:` en un mismo step → YAML no permite claves repetidas. Solución: `run: |` (bloque multilínea).
- `branches: [all]` → filtra por una rama llamada "all". Para todas: no poner filtro (o `'**'`).
- En `pull_request`, `branches` es la rama **destino** del PR.

## Etapa 3 — Mejoras de CI
**Qué hicimos**
- **Caché** de npm con `cache: npm` en `setup-node`.
- **Matriz** de versiones: Node 22, 24 y 26 (las LTS soportadas por Vitest) en paralelo, con `fail-fast: false`.
- **Badge** de estado al inicio del README.

**Lo aprendido**
- La caché guarda `~/.npm` (los paquetes descargados), no `node_modules`. Su clave es el hash de `package-lock.json`.
- `${{ ... }}` = expresión de GitHub Actions; `matrix.node-version` toma el valor del job actual.
- Una matriz multiplica los jobs: 3 versiones = 3 jobs en paralelo.
- `fail-fast: true` (por defecto) cancela los demás jobs al primer fallo; `false` deja terminar todos.

**Mini ejercicio**
- [x] Añadir `"engines": { "node": ">=22.12.0" }` a `package.json`.
- [x] Ampliar la matriz con `os: [ubuntu-latest, windows-latest]` → 2 × 3 = 6 jobs.

**Errores y dudas (y aprendí)**
- `runs-on: [ubuntu-latest, windows-latest]` NO crea dos jobs: pide UNA máquina con ambas etiquetas (no existe). Lo correcto: `os` en la matriz + `runs-on: ${{ matrix.os }}`.
- `npm ci` solo falla si las **dependencias** de `package.json` y del lock no cuadran; cambios de metadatos (`engines`, `scripts`…) no lo rompen.
- `engines` es informativo salvo que se active `engine-strict=true` en `.npmrc`.
- Clave de caché = `node-cache-<SO>-x64-npm-<hash del lock>`: cambia con el SO o con el lock (no con la versión de Node). Caché sin uso 7 días → se borra.

## Etapa 4 — Protección de ramas
**Qué hicimos**
- Job `ci-ok` en el workflow: espera a toda la matriz (`needs: build`) y falla si algo falló. Es el único check obligatorio.
- Ruleset en GitHub para `main`: PR obligatorio + check `ci-ok` obligatorio + bloquear force push y borrado.

**Lo aprendido**
- El CI solo avisa; la protección de ramas **impide** el merge si falla.
- Flujo: rama → commits → push → PR → CI ✅ → merge.
- Los checks obligatorios se eligen por **nombre de job** → con matrices conviene un job resumen.
- Un job `skipped` cuenta como aprobado → el job resumen necesita `if: always()`.

**Fallo provocado**
- [x] PR con un test roto → ver el merge bloqueado → arreglar en la misma rama (PR #1).

**Mini ejercicio**
- [x] Intentar `git push` directo a `main` y leer el rechazo (subido luego por PR #2).
- [x] Ver en `Settings → Rules → Insights` el historial de la regla.

## Etapa 5 — Docker
**Qué hicimos**
- La app pasa a ser una API HTTP (`src/server.js`): `/health`, `/sumar`, `/restar`, `/multiplicar`, `/dividir` con `?a=&b=`. Puerto por variable `PORT`.
- Tests del servidor (`tests/server.test.js`) levantándolo en un puerto libre (puerto 0).
- `Dockerfile` (node:24-alpine, solo deps de producción, usuario no root, HEALTHCHECK) y `.dockerignore`.
- Job `docker`: en PR solo construye; en push a `main` publica en `ghcr.io/jrequena/ci-cd` con tags `latest` y `sha-xxxxxxx`.
- `ci-ok` ahora espera a `build` y `docker`.

**Lo aprendido**
- Imagen = plantilla inmutable; contenedor = imagen en ejecución.
- Orden de capas: copiar `package*.json` → `npm ci` → copiar código, para aprovechar la caché de Docker.
- `GITHUB_TOKEN` es automático; con `permissions: packages: write` puede publicar en ghcr.io sin crear secretos.
- Etiqueta por SHA = trazabilidad (sé qué commit hay en cada imagen) y permite hacer rollback.
- Construir en PR (sin publicar) detecta un Dockerfile roto antes del merge.

**Mini ejercicio**
- [x] Ejecutar la imagen local en el puerto 8080 usando la variable `PORT`.
- [x] Descargar la imagen publicada desde ghcr.io y ejecutarla.

**Errores y dudas (y aprendí)**
- `-p HOST:CONTENEDOR`: los dos lados son independientes (el 8080 de mi PC ya lo usaba WordPress → `-p 8081:8080`).
- Bug del HEALTHCHECK con puerto 3000 fijo → contenedor "unhealthy" con `PORT=8080`. Solución: usar `$PORT`. Lección: un valor, un solo sitio.
- En producción no se construye: se descarga (`docker pull`) la imagen que publicó el CI.

## Etapa 6 — CD con staging y producción
**Qué hicimos**
- `/health` devuelve también `version` (el SHA del commit, grabado en la imagen con `--build-arg APP_VERSION`).
- Imagen etiquetada también con el SHA completo (`type=sha,format=long`).
- `scripts/deploy.sh`: llama al deploy hook de Render con `imgURL` (imagen exacta) y espera a que `/health` muestre la versión nueva (smoke test).
- Jobs `deploy-staging` (automático tras merge) → `deploy-production` (con aprobación manual), con `environment` y `concurrency`.
- Render: 2 servicios gratuitos desde imagen existente (`calculadora-staging`, `calculadora-prod`).
- GitHub Environments `staging` y `production`: secreto `RENDER_DEPLOY_HOOK` + variable `APP_URL` en cada uno.

**Lo aprendido**
- CI = verificar; CD = entregar/desplegar automáticamente lo verificado.
- Staging = copia de producción para probar antes. Se despliega la MISMA imagen en ambos (build once, deploy many).
- Environments: mismos nombres de secretos con valores distintos por ambiente; reglas de protección (aprobación).
- Secreto (oculto en logs) vs variable (visible, no sensible).
- Smoke test: comprobación mínima tras desplegar; verificar la **versión** evita creer que funciona cuando sigue la vieja.

**Fallo provocado**
- [x] Desplegar sin el secreto en staging → leer el error del script.

**Mini ejercicio**
- [x] Rechazar una vez el despliegue a producción y ver qué queda en cada ambiente.
- [x] Añadir un endpoint `/version` (con su test) y seguirlo de staging a producción.

**Resultado:** staging y producción en línea (`calculadora-staging` / `calculadora-prod` en Render).

## Etapa 7 — Buenas prácticas
**Qué hicimos**
- **Secretos / mínimo privilegio:** `permissions: contents: read` global en los workflows; cada job pide solo lo que necesita. Secret scanning + push protection activados en GitHub.
- **Dependabot** (`.github/dependabot.yml`): PRs semanales para npm, GitHub Actions y la imagen base de Docker.
- **CodeQL** (`.github/workflows/codeql.yml`): análisis de seguridad en push, PR y cada lunes.
- **Releases SemVer** (`.github/workflows/release.yml`): al publicar `vX.Y.Z`, la imagen `sha-<commit>` ya probada recibe las etiquetas `X.Y.Z`, `X.Y` y `X` (sin reconstruir).
- **Rollback** (`.github/workflows/rollback.yml`): manual, elige ambiente + tag o SHA; verifica que la imagen existe y reutiliza `deploy.sh`.

**Lo aprendido**
- SemVer: MAYOR (rompe compatibilidad) . MENOR (función nueva compatible) . PARCHE (corrección).
- Conventional Commits (`feat:`, `fix:`, `chore:`…) indican qué número subir.
- Un secreto en Git queda en el historial aunque se borre → hay que **rotarlo** (generar uno nuevo).
- Los workflows de PRs de Dependabot y de forks no reciben secretos.
- Rollback rápido = volver a desplegar una imagen anterior (inmutable), no revertir y reconstruir.
- CodeQL "default setup" y un `codeql.yml` propio no pueden convivir: o uno u otro.

**Fallo provocado**
- [ ] Rollback a una versión sin imagen (`742c88f`) → leer el error.

**Mini ejercicio**
- [ ] Publicar la release `v1.0.0` y comprobar las etiquetas en Packages.
- [ ] Añadir una función nueva (`feat:`), publicar `v1.1.0`, hacer rollback de producción a `v1.0.0` y volver a `v1.1.0`.

## Próximas etapas
8. Terraform y GitOps
