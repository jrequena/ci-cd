# Progreso del aprendizaje CI/CD

**Etapa actual:** 1 — App mínima ✅ (pendiente: mini ejercicio)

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
- [ ] Añadir `multiplicar(a, b)` con su test.
- [ ] Romper el lint a propósito y ver el error.

## Próximas etapas
2. CI básico · 3. Mejoras de CI · 4. Protección de ramas · 5. Docker · 6. CD · 7. Buenas prácticas · 8. Terraform y GitOps
