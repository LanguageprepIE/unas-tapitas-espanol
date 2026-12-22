# Unas Tapitas de Español — reinicio de producción (20/12/2026)

## Estado y alcance
- La base aprobada es `main` en `360319ccb9e0b493724d43329db2710649a3c441` (U1–U3 de 1st Year). Mantener intactos funcionamiento, contenidos, audios aprobados, rutas, progreso y recursos compartidos. La PR #18 recoge la aprobación de U3 y las correcciones de diciembre; no revertirlas.
- La rama activa para empezar de nuevo es `rebuild/first-year-unit4`. La U4 se diseñará desde cero sobre esa base, usando la programación docente original y la arquitectura existente. No reutilizar contenido, diseño, actividades ni audios de los borradores descartados.
- No fusionar, importar, aplicar cherry-pick ni continuar las ramas `feature/unit4-mi-gente`, `feature/unit5-donde-vivo`, `feature/2y-u1-mis-pasatiempos` o `feature/5y-hl-u1-asi-soy-yo`, ni sus copias de seguridad. Se conservan únicamente por trazabilidad: no constituyen una fuente de producción.
- Copias de seguridad fijadas al reinicio:
  - `archive/2026-12-20/pre-restart-main`: `360319ccb9e0b493724d43329db2710649a3c441`
  - `archive/2026-12-20/luli-unit4-mi-gente`: `f0ea8d8647276646b018a0607a3bccd4bc0ffcc3`
  - `archive/2026-12-20/luli-unit5-donde-vivo`: `adf6e751db489dbbc70dcf9dd01c749bb8d9b541`
  - `archive/2026-12-20/luli-2y-mis-pasatiempos`: `3bd337037f22858d47261a19c6ca1d720f9f3b92`
  - `archive/2026-12-20/luli-5y-hl-asi-soy-yo`: `6a303b1336569917b7d97bdda8a18bf75932e9b0`

## Criterios permanentes de trabajo
1. Priorizar First Year hasta completar unidades completas. No abrir otros cursos en paralelo sin indicación docente.
2. Mantener el modelo Learn / Explore / Practise / Communicate / Play. Learn adquiere contenido y modelos en contexto; Explore permite manipular el idioma y descubrir cambios; Practise consolida con variedad y feedback; Communicate requiere producción o intercambio con un objetivo; Play propone una mecánica de juego real, no un cuestionario con otro nombre.
3. Diseñar experiencias atractivas y adecuadas a adolescentes irlandeses en secundaria, con imágenes pertinentes, interacción significativa, apoyos graduados y contenidos originales. El diseño visual, la riqueza lingüística y la pedagogía tienen el mismo peso que la implementación técnica.
4. Vincular cada bloque a resultados curriculares y reutilizar los componentes, estilos, recursos y motores ya aprobados cuando aporten valor. No crear una nueva arquitectura o rehacer lo que funciona por defecto.
5. Conservar audios existentes aprobados. Preparar un inventario y guiones completos de pronunciación y escucha, con voces naturales y diferenciadas cuando proceda. No consumir créditos de ElevenLabs sin comprobar saldo y alcance; nunca habilitar facturación adicional ni regenerar audios aprobados innecesariamente.
6. Comprobar la cobertura real de lo planificado, la variedad de actividades, los audios y sus transcripciones, los modos de idioma, navegación, feedback, accesibilidad y compatibilidad en iPad/Safari, móvil y PC. Las pruebas automatizadas no sustituyen una revisión visual, pedagógica o de oído.
7. Antes de declarar una unidad terminada, preparar una vista privada funcional, revisar los recorridos completos y obtener la aprobación docente antes de integrar/publicar. Distinguir entre borrador, unidad completa pendiente de aprobación y publicada. No medir avance por cantidad de commits, documentos ni pruebas.
8. No recopilar datos identificativos del alumnado; conservar las indicaciones y los patrones de privacidad de las unidades aprobadas.

El siguiente trabajo es construir una nueva U4 con diseño y actividades originales. Este archivo documenta el reinicio; no implementa ni publica una unidad nueva.
