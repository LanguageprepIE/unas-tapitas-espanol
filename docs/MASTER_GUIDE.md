# Unas Tapitas de Español 2.0 — Guía maestra
**Fecha de consolidación:** 22 de diciembre de 2026  
**Repositorio:** [LanguageprepIE/unas-tapitas-espanol](https://github.com/LanguageprepIE/unas-tapitas-espanol)  
**Estado:** propuesta de consolidación documental para aprobación docente; no autoriza cambios de contenido ni publicación.

## 0. Cómo utilizar esta guía

Leer este documento antes de planificar, programar o revisar una unidad. Es el punto de entrada a las decisiones pedagógicas, curriculares, visuales y técnicas; no sustituye las fuentes originales ni la aprobación del profesor. Cuando se apruebe, la versión canónica será `docs/MASTER_GUIDE.md` en `main`. Las copias en ChatGPT son de consulta, no versiones independientes.

Orden de autoridad: decisiones explícitas más recientes del docente; esta guía y documentación vigente; Units of Learning y especificación correspondiente; evidencia del código y de las pruebas. En caso de conflicto, identificarlo y pedir decisión solo si afecta al alcance o la pedagogía. No convertir una propuesta histórica en una obligación ni dar por vigente un pendiente antiguo. No copiar documentos internos del centro ni datos identificativos al repositorio público.

## 1. Propósito e identidad

Plataforma gratuita, accesible e interactiva de español para adolescentes de secundaria en Irlanda, pensada para complementar la enseñanza presencial y permitir aprendizaje autónomo. Materiales originales (texto, imágenes, explicaciones, escuchas, ejercicios, juegos); usar la programación docente como referencia, no reproducir ni adaptar directamente Fiesta, Aprendemos, Venga u otros libros comerciales.

Diseño visual cercano, alegre y tranquilo, inspirado en Cádiz, el mar y la luz, sin reducir España a tópicos. Incorporar el mundo hispanohablante con ejemplos situados y variados. No infantilizar al alumnado; las ilustraciones y la interacción deben aportar significado. Diversidad de familias, personas y experiencias sin obligar a revelar datos familiares reales.

El éxito se mide por lo que un alumno comprende y puede hacer con el idioma, no por el número de pantallas, commits, audios o pruebas.

## 2. Arquitectura curricular

Itinerarios: 1st Year, 2nd Year, 3rd Year y Leaving Certificate (HL/OL, con progresión entre 5th y 6th Year, no rutas independientes por año). TY no forma parte del alcance actual. Priorizar completar First Year salvo decisión docente distinta.

Las unidades digitales son **más cortas, numerosas y comunicativas** que los grandes bloques de las Units of Learning. No existe aquí una cantidad fija de unidades ni una secuencia nueva aprobada. Dividir temas cuando permita enseñar con profundidad y evitar saturación. Cada unidad tiene objetivos verificables; no necesita agotar un tema ni introducir paradigmas completos. Una decisión de posponer contenido debe quedar reflejada en la matriz, no desaparecer.

Currículo en espiral: diagnóstico ligero donde convenga, recuperación de conocimientos previos, nuevas aplicaciones, revisión espaciada y apoyos accesibles sin obligar al alumnado de cursos superiores a volver a un curso inferior. Distinguir lenguaje productivo, reconocimiento y extensión opcional. Aumentar complejidad por nivel y autonomía.

### 2.1 Mapa de referencias del centro (no catálogo digital definitivo)

Fuentes consultadas en el proyecto de ChatGPT, sintetizadas aquí en términos propios. Son documentos de determinados cursos escolares, no una prueba de cobertura completa de Tapitas.

| Itinerario | Bloques curriculares de referencia | Fuente |
| --- | --- | --- |
| 1st Year | Saludos, identidad, números y sonidos; aula, horario y trayectos; fechas, cumpleaños y descripciones; familia y mascotas; vivienda y localización; colegio, instalaciones, normas y hora; rutina y tareas domésticas; repaso | 1st Year Units of Learning.docx (2024/25) |
| 2nd Year | Aficiones, deporte y música; ropa y tiendas; tiempo y estaciones; viajes, transporte y planes; comida, compras, restaurante y recetas; ciudad, comercios y direcciones; repaso y tareas de interacción/CBA | Second year Units of Learning 2025-26 copy.docx |
| 3rd Year | Vacaciones; colegio; experiencias pasadas; salud; situaciones hipotéticas; viajes; aficiones; repaso y tareas de evaluación. El documento organiza resultados y evaluación, con referencias a libros que no se reproducirán | 3rd years units of learning 2025 2026.pdf |
| LC HL / 5th | Identidad, familia, juventud/amistad, casa y zona, instituto, vacaciones/viajes; desarrollo oral, lectura, escucha y escritura con complejidad creciente | 5th year Units of Learning.docx |
| LC OL / 5th | Los seis ejes personales anteriores, con gramática productiva acotada, expresiones funcionales, producción breve y estrategias de comprensión; no exigir subjuntivo productivo ni ensayos de opinión HL | 5th Year Spanish Ordinary Level - Adapted Units of Learning.docx |
| LC / 6th | Vacaciones, aficiones, tecnología, salud, moda, trabajo, temas de actualidad y preparación de oral y examen; adaptar profundidad y producción a HL/OL | 6th year Spanish - Unit of Learning 2026-27.docx (encabezado interno 2025/26) |

La [matriz curricular inicial de 1st Year](MATRIZ_CURRICULAR_1ST_YEAR.md) documenta U1 y las primeras fases de U2, con correspondencia a los resultados MFL 2025; sus últimas notas sobre U2 pendiente son históricas. La [auditoría final de U2](unit2/auditoria-pedagogica.md) completa esa evidencia. No se ha localizado una matriz detallada y definitiva de **todo** JC ni un catálogo cerrado de micro-unidades; no fingir que existe. Antes de diseñar una unidad, contrastar las fuentes pertinentes del centro y la especificación aplicable a la cohorte (la referencia ya registrada para quienes comenzaron 1st Year en septiembre de 2026 es [MFL 2025](https://curriculumonline.ie/junior-cycle/junior-cycle-subjects/modern-foreign-languages/2025/expectations-for-students/)). No trasladar automáticamente numeraciones de LO 2017 a 2025. Actualizar la matriz de forma incremental, sin volver a auditar todo el proyecto para cada entrega.

Registro mínimo por objetivo: contenido/función, prerrequisito, introducción o recuperación, grado de dominio esperado, actividad donde se enseña, experimenta, practica y aplica, ficha transversal, LO y evidencia. Distinguir cobertura directa de parcial; una selección de modelo no equivale a producción espontánea, ni una palabra aislada a comprensión de un texto.

## 3. Las cinco secciones: responsabilidades y límites

| Sección | Función | Criterio observable |
| --- | --- | --- |
| Learn | Adquirir y comprender lenguaje, modelos y estrategias. | El alumno puede entender las formas nuevas sin explicación previa del profesor, con imágenes/contexto, modelos claros, audio cuando aporta y comprobaciones breves. |
| Explore | Experimentar y descubrir patrones. | Cambia variables (persona, cantidad, lugar, género, palabra, orden...) y observa cómo se transforma el mensaje; feedback explicativo sin penalización. No es una serie de tests disfrazados. |
| Practise | Consolidar mediante recuperación, comprensión y producción graduada. | Variedad pertinente: reconocimiento, escucha/lectura, transformación, escritura y transferencia, con errores accionables y oportunidades de reintento. |
| Communicate | Usar español para transmitir información y expresar ideas. | Resultado comunicativo realista (perfil, diálogo, aviso, decisión, intercambio), modelos con datos diferentes, apoyos y revisión; individual o cooperativo cuando proceda. No prometer que una simulación equivale a conversación espontánea. |
| Play | Reforzar mediante una mecánica lúdica significativa. | Decisiones, objetivos, consecuencias, humor o retos; no simplemente preguntas de opción múltiple con puntos. Identidad propia, como las experiencias U1; juego no obligatorio para completar el aprendizaje. |

### Learn: criterio fundamental de suficiencia

Presentar un audio o un texto contextualizado **no equivale a enseñar**. Para cada estructura o término nuevo que luego se exija: introducir significado y uso con explicaciones breves y modelos en español, apoyo en inglés adecuado, oportunidades de reconocimiento y pequeña práctica con feedback; enlazar el recurso de referencia pertinente. Los conocimientos previos se recuperan y aplican, no se reenseñan exhaustivamente. Las miniprácticas no tienen que convertirse en baterías largas si Explore y Practise consolidan de verdad; justificar la suficiencia de la secuencia completa.

Antes de implementar, comprobar: ¿un alumno que domina las unidades anteriores, pero desconoce el contenido nuevo, puede aprenderlo autónomamente aquí? ¿Se evalúa solo lo que ha tenido oportunidad de aprender? ¿Puede recuperar la explicación en medio de la actividad? Si no, el bloque no está listo. No forzar explicaciones largas ni ocultar la enseñanza en una ficha externa. Las fichas complementan la experiencia.

### Comprensión auditiva y lectora

Los clips de vocabulario sirven de modelo; las escuchas completas presentan comunicaciones contextualizadas. Distinguir primera exposición de comprensión evaluada. Reutilizar la grabación aprobada en Practise con preguntas que solo pidan datos realmente presentes, posibilidad de volver a escuchar y revelado/feedback posterior a respuesta. No anticipar en traducciones o transcripciones la solución de una tarea de comprensión. La producción abierta requiere modelos y criterios/checklist, no una pretendida corrección automática infalible.

## 4. Resource Library (biblioteca transversal)

No confundir con `activity-library/`, que contiene formatos técnicos. La Resource Library permite consultar gramática y vocabulario sin salir del recorrido de aprendizaje y reutilizar las explicaciones. IDs estables, rótulos y etiquetas bilingües, filtros de texto/tipo/nivel, enlaces desde las ayudas y retorno al punto de origen conservando foco, filtros y estado de sesión. El vocabulario incluye palabras con artículo cuando es pertinente, modelos de uso y pronunciación existente cuando está disponible.

**Inventario verificado en `main` (22/12/2026): 15 entradas:** 6 de gramática, 7 de vocabulario y 2 de escucha. Fuente de verdad: [data/library.mjs](../data/library.mjs), [data/el-aula.mjs](../data/el-aula.mjs) y [data/unit3.mjs](../data/unit3.mjs).

| Tipo | Recursos y procedencia |
| --- | --- |
| Grammar (6) | U1: edad con tener; nombre con llamarse; cómo te encuentras con estar. U2: artículos/género/número/concordancia; gustar y preferencias. U3: describir a alguien. |
| Vocabulary (7) | U1: expresiones para conversar; números 0–20; alfabeto. U2: objetos escolares (incluye modelos es/son, hay y tengo); días lectivos y asignaturas; transporte y desplazamientos. U3: fechas y cumpleaños. |
| Listening (2) | U1: Dos personas nuevas; Una primera conversación. |

U1 son enlaces a secciones originales, no ocho fichas duplicadas. U2 contiene cinco fichas; U3 añade dos recursos. Ver [inventario U1](unit1-library-inventory.md), [PR #16](https://github.com/LanguageprepIE/unas-tapitas-espanol/pull/16) y [PR #17](https://github.com/LanguageprepIE/unas-tapitas-espanol/pull/17). La biblioteca **ya proporciona acceso temático al vocabulario**; no se ha verificado un diccionario global palabra por palabra, con todos los audios. Pronunciación, cultura y estrategias de aprendizaje son dimensiones transversales contempladas; no son filtros implementados hoy. Ampliar gradualmente con recursos derivados de cada unidad; un diccionario exhaustivo o nuevas categorías requieren acuerdo y diseño, no bloquear producción.

## 5. Referencias pedagógicas que deben conservarse

Estado comprobado por el catálogo de main y los registros de PR; base de reinicio: `360319ccb9e0b493724d43329db2710649a3c441`.

| Unidad | Estado y evidencia | Valor como modelo |
| --- | --- | --- |
| 1st Year U1 — Hola y bienvenidos | Completa, aprobada y probada en dispositivos reales: [validación](Validacion_Unidad_1.md), [hoja de ruta](HOJA_DE_RUTA.md), PR #2 y #4. | Learn fundacional; seis laboratorios de Explore (incluida Question Machine); Play con juegos auténticos, no exámenes. |
| U2 — El aula | Completa en main, PR #16 cerrada e integrada; auditoría final y revisión docente documentadas. PR #17 incorpora recursos U1. | **Referencia principal de profundidad didáctica:** Learn A–D (mochila, semana, trayecto, escuela y cultura en Cádiz); cuatro experimentos Explore, cuatro tandas de Practise, producto comunicativo y juego de decisiones. Explicaciones antes de exigir estructuras, fichas enlazadas y continuidad. |
| U3 — ¿Quién es quién? · Perfiles y cumpleaños | [PR #18](https://github.com/LanguageprepIE/unas-tapitas-espanol/pull/18): cinco secciones, 90 clips y dos escuchas; confirmación docente de oído y Safari/iPad, corrección de junio; integrada el 11/12/2026 en 360319c. [Registro](unit3/README.md). | Learn en bloques con vocabulario visual y modelos; manipulación de persona y concordancia, fechas, recuperación, perfil y juegos de memoria/pistas. |
| U4 — Mi familia | En revisión; no está en el catálogo de main. El prototipo de El álbum de Vera tiene una carencia detectada en Learn: audio sin enseñanza suficiente. | No usarlo como estándar hasta revisión y aprobación; mantener lo útil si se aprueba el rediseño. |
| Otros cursos | Portadas, sin unidades activas en main. | Desarrollo pendiente; no importar ramas descartadas. |

Los documentos README, hoja de ruta, arquitectura y matriz contienen estados históricos que aún mencionan U2 pendiente; leerlos como información de su fecha, no como estado actual. Las unidades 1–3 son el punto de partida protegido. La publicación y las pruebas registradas no implican certificar accesibilidad universal ni que no puedan detectarse futuras mejoras.

## 6. Siguiente unidad: Mi familia (orientación, no diseño aprobado)

La programación de First Year incluye familiares, descripción, mascotas, artículos determinados, posesivos, posesión con de, verbos regulares en -ar, diminutivos y contexto cultural. U2 ya introduce artículos/concordancia, es/son, hay y tengo; U3 aporta descripciones. U4 debe recuperar estos contenidos, no reconstruirlos. Si se exige **somos**, introducirlo explícitamente y contrastarlo en contexto con hay y tengo. Enseñar vocabulario familiar, mascota y relaciones necesarios para el objetivo, con palabras/modelos y minipráctica; aprovechar fichas previas y enlazarlas. Determinar qué posesivos, formas en -ar, contenidos culturales y otros contenidos se introducen ahora o se distribuyen en unidades posteriores, y anotarlo en matriz. No anticipar todos los -er/-ir si no corresponde. El audio de Vera puede ser exposición contextualizada o aplicación integradora, no la única enseñanza.

Pendiente de decisión docente: alcance final y secuencia de Learn de U4, inventario exacto de nuevo vocabulario/modelos, recursos nuevos necesarios, equilibrio con las demás secciones. No autoriza generar audios ni publicar U4.

## 7. Lengua, inclusión y criterios visuales

Español peninsular natural como referencia; reconocer variantes legítimas sin sobrecargar niveles iniciales (no enseñar voseo ni usted/ustedes innecesariamente allí). Tres modos: English, Bilingual, Español. Más apoyo en inglés en 1st Year y OL, reducción progresiva; ejemplos, respuestas evaluadas y textos de comprensión conservan el español cuando es el objeto de evaluación. Evitar reglas engañosas, especialmente ser/estar como mera permanencia/temporalidad. Enseñar significado y construcción contextual.

Controles táctiles cómodos, teclado, foco restaurado, etiquetas y estados accesibles, contraste y reflujo en móvil, iPad/Safari y PC; instrucciones concisas y visibles. No incluir paneles internos de depuración ni revisiones de audio en pantallas del alumno. No recoger datos identificativos; favorecer personajes ficticios para temas personales. Evitar depender de descargas, cuentas o APIs remotas para completar una actividad. No declarar certificación de accesibilidad por pruebas unitarias.

## 8. Arquitectura y reutilización

Aplicación estática, sin dependencias npm instalables; `catalogue.mjs` controla rutas y estados; `app.js` y estilos compartidos; `progress.mjs`, motores y módulos de datos por unidad; `assets/audio/` y assets visuales. Conservar enlaces y comportamiento de U1–U3. Ver [arquitectura](ARQUITECTURA_NAVEGACION.md), [mantenimiento](MANTENIMIENTO.md) y [biblioteca de actividades](ACTIVITY_LIBRARY.md). `activity-library/` tiene demostración aislada con formatos illustrated-discovery y listen-choose-reveal, validación de datos y renderizador; no asumir que todos los bloques ya usan ese motor. Reutilizar navegación, idioma, progreso, reproductores, feedback y formatos existentes cuando sean adecuados; crear experiencias específicas solo cuando aportan valor. Evitar abstracciones prematuras y rediseños masivos. Game Zone independiente fue prevista en la hoja de ruta, no requisito implementado ni bloqueo para unidades.

## 9. Audio y otros recursos

1. Inventario de audios e imágenes existentes, incluidos guiones exactos y usos; reutilizar los aprobados sin alterar sus MP3.
2. Antes de generar, lista de guiones exactos, finalidad (pronunciación/modelo/listening), voz, alcance y autorización; comprobar créditos. No ampliar facturación ni consumir más de lo autorizado. Mantener voz peninsular natural y diferenciada cuando proceda. U3 documenta Laura López y JR, velocidad de reproducción inicial 0,80×; conservar preferencias de unidades aprobadas.
3. Guardar archivos reales, no sustitutos vacíos. Cada clip coincide con texto completo; controlar voz, pronunciación, pausas, cortes, integridad y rutas. Comprobar reproducción en navegador/dispositivo; ASR, hashes y FFmpeg complementan, no sustituyen escucha humana.
4. Si hay un audio incorrecto, retirar o marcar pendiente y sustituir únicamente con autorización. No regenerar audios correctos. No depender de voz del navegador para un recurso obligatorio (incidencia Android documentada).
5. Consultar [producción de escuchas](listening-production.json), [audio Explore](EXPLORE_AUDIO.md), [audio U2](unit2/README.md) y [audio U3](unit3/README.md).

## 10. Procedimiento de producción y aceptación

- Diseño pedagógico antes de código: objetivos, prerrequisitos, vocabulario y gramática, modelos, actividad, destreza, feedback, recursos y alcance. Comprobar qué ya existe y definir qué queda para después.
- Reutilización: seleccionar formatos y recursos reales; evitar rehacer unidades aprobadas. Diseñar bloques completos cuando estén maduros, no dividir en entregas artificiales.
- Implementación: rama desde base aprobada y PR limitado al alcance; preservar contenido y audios anteriores. Preferir trabajo secuencial por unidades completas; no abrir cursos en paralelo sin indicación.
- QA: recorrer cada sección y comprobar la matriz de enseñanza/práctica/aplicación; probar feedback, respuestas, textos, audios y transcripciones, los tres idiomas, navegación, progreso, retorno desde biblioteca, reflujo, teclado y dispositivos. Ejecutar `npm test` y `npm run build` con Node 24 LTS, FFmpeg/ffprobe. Verificar que no hay regresiones.
- Entrega de vista previa privada real del alumno, sin depuración, con estado y limitaciones claramente descritos. El profesor prueba y solicita cambios. No confundir CI verde con revisión pedagógica.
- **No fusionar a main ni publicar una unidad sin autorización explícita docente.** Diferenciar borrador, completa pendiente de aprobación, aprobada y publicada. Tras autorización, fusionar y verificar versión pública y recursos.
- Actualizar el catálogo, matriz e inventario en la entrega pertinente; registrar decisiones con fecha y enlaces, sin informes repetitivos ni rediseñar la planificación completa. Mantener esta guía breve y vigente.

### Lista de aceptación pedagógica para cualquier nueva unidad

- [ ] Objetivos comunicativos, prerrequisitos y contenidos nuevos/de recuperación delimitados.
- [ ] Learn enseña realmente todos los contenidos nuevos exigidos y permite aprender sin depender de una explicación anterior del profesor.
- [ ] Explore manipula el idioma; Practise ofrece consolidación suficiente; Communicate tiene propósito; Play tiene mecánica lúdica pertinente.
- [ ] Recursos transversales existentes enlazados, nuevas fichas justificadas y vocabulario recuperable.
- [ ] Comprensión de textos y audios correcta; no hay respuestas anticipadas ni datos inventados; producción abierta con apoyos y revisión.
- [ ] Cobertura curricular y límites explícitos; sin contenido de relleno ni sobrecarga.
- [ ] QA técnico/visual/lingüístico concluido (o limitaciones comunicadas), revisión docente y autorización de publicación.

## 11. Protección del reinicio de diciembre

El trabajo de producción anterior descartado no se recupera mediante merge, importación o cherry-pick: ramas `feature/unit4-mi-gente`, `feature/unit5-donde-vivo`, `feature/2y-u1-mis-pasatiempos`, `feature/5y-hl-u1-asi-soy-yo` y sus copias de seguridad quedan solo para trazabilidad. La documentación de reinicio del 20/12 en la rama de reconstrucción fija U1–U3 como base protegida. No eliminar ramas o materiales históricos, ni reutilizar los descartados. No imponer una nueva arquitectura a raíz de este documento. Mantener las decisiones recientes del docente y preservar las pruebas ya realizadas.

## 12. Pendientes documentales concretos (no nuevo proyecto)

1. Aprobar esta consolidación y colocar enlace a la versión canónica en las instrucciones de ChatGPT; en futuros encargos, consultarla antes de producir.
2. A medida que se diseñen unidades, extender la matriz curricular de JC/LC con introducción, consolidación, recuperación y evidencia; decidir la división en unidades cortas en contexto. No rehacer el currículo ni bloquear la continuidad.
3. Cerrar el alcance de U4 Learn y verificar toda la secuencia. No exigir crear una biblioteca exhaustiva, Game Zone ni un nuevo framework antes de avanzar.

**Fuentes complementarias:** [instrucciones históricas de migración](INSTRUCCIONES_MIGRACION.md), [revisión de U1](Revision_contenidos_Unidad_1.md), [Play U1](PLAY_UNIDAD_1.md), [Learn D](UNIT2_LEARN_D.md), [Explore U2](unit2/explore.md), [auditoría U2](unit2/auditoria-pedagogica.md), [inventario U1](unit1-library-inventory.md), [U3](unit3/README.md). Se consultaron las instrucciones permanentes del proyecto de ChatGPT, su texto original de principios y las seis Units of Learning. La guía no contiene la documentación interna completa del centro, guiones de audios ni datos personales.
