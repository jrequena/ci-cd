[![CI](https://github.com/jrequena/ci-cd/actions/workflows/ci.yml/badge.svg)](https://github.com/jrequena/ci-cd/actions/workflows/ci.yml)

# Objetivo
Quiero aprender CI/CD de forma práctica usando este repositorio, VS Code y GitHub Actions. Actúa como mi tutor: avanza paso a paso, explica el porqué de cada cosa y espera mi confirmación antes de pasar a la siguiente etapa. Responde en español.

# Mi nivel
Principiante en CI/CD. Uso VS Code y GitHub.

# Plan por etapas
1. **App mínima**: crea una app sencilla en Node.js (o Python si lo prefiero) con 2 o 3 tests unitarios y un linter.
2. **CI básico**: workflow `.github/workflows/ci.yml` que en cada push y pull request instale dependencias, corra lint y tests.
3. **Mejoras de CI**: caché de dependencias, matriz de versiones, badge de estado en el README.
4. **Protección de ramas**: explícame cómo exigir que el CI pase antes de hacer merge a `main`.
5. **Docker**: Dockerfile para la app y un job que construya la imagen y la publique en GitHub Container Registry.
6. **CD**: despliegue automático a un servicio gratuito (Render, Fly.io o similar) con ambientes staging y producción.
7. **Buenas prácticas**: secretos, versionado semántico y releases, escaneo de seguridad (Dependabot, CodeQL), rollback.
8. **Extra**: introducción a Terraform y GitOps.

# Reglas
- En cada etapa: explica el concepto en pocas líneas, crea o modifica los archivos, y dime cómo verificar el resultado (pestaña Actions, comandos locales).
- Provoca a propósito un fallo en el pipeline al menos una vez para que aprenda a leer los logs.
- Al final de cada etapa, dame un mini ejercicio para hacer yo solo.
- Mantén un archivo `PROGRESO.md` con lo aprendido y la etapa actual.

cambio de prueba para etapa 4