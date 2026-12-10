# Progreso del aprendizaje CI/CD

**Etapa actual:** 2 — CI básico 🔄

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
- [ ] Romper un test, hacer push, leer el log en Actions y arreglarlo.

**Mini ejercicio**
- [ ] Añadir un step que imprima las versiones de Node y npm.
- [ ] Hacer que el workflow solo corra con push a `main` (y en todos los PR).

## Próximas etapas
3. Mejoras de CI · 4. Protección de ramas · 5. Docker · 6. CD · 7. Buenas prácticas · 8. Terraform y GitOps
