# Unidad 4 · Mi gente · paquete inicial de contenidos

Borrador interno para First Year. Basado en L05, G05–06, G09–10 y G34 de la matriz de octubre. La finalidad es presentar a personas de un entorno ficticio y acordar quién cuida una mascota. No se piden datos del alumnado. Sin dependencia técnica de la U3 ni audios generados.

## Learn · Cuatro bloques

| Bloque | Núcleo activo | Transferencia rápida |
|---|---|---|
| A · Mi gente | mi madre, mi padre, mi hermana, mi hermano, mi abuela, mi abuelo, mi prima, mi primo, una amiga, un amigo | A partir de un dibujo o esquema, identificar quién es cada persona de Mara. Ampliación: «vive con…», sin usar un único modelo familiar. |
| B · Las mascotas | el perro / la perra, el gato / la gata, el conejo / la coneja; grande, pequeño/-a, tranquilo/-a, curioso/-a | Elegir tarjetas que coincidan con un anuncio: «Buscamos a una persona para cuidar a una gata tranquila». Recuperar un/una y mostrar el/la en el mismo contexto: «Hay una gata. La gata se llama Nube». |
| C · ¿De quién es? | el perro de Mara; mi perro / mis perros; su perra / sus perras | Cambiar solo el número de mascotas: «Es su perra» → «Son sus perras». Cambiar luego el nombre del dueño sin cambiar su/sus: «Son las perras de Inés» → «Son sus perras». «Su» no indica si hablamos de él o de ella. |
| D · Cuidamos a Coco | cuidar, alimentar, pasear, ayudar; yo cuido, tú cuidas, Inés cuida; nosotros cuidamos como ampliación | Elegir la forma del verbo para identificar quién hace cada tarea. Presentar primero las tres voces que harán falta en la actividad; incluir el paradigma completo solo como ayuda. Diminutivos en reconocimiento opcional: perrito no equivale siempre a perro pequeño. |

## Explore · Dos contrastes

1. **El artículo cambia el referente.** «Hay un perro en el refugio. El perro se llama Coco». Elegir una imagen para la primera frase y señalar el mismo animal en la segunda. Volver a practicar con «una gata / la gata».
2. **El posesivo sigue a lo poseído.** Con el personaje fijo, alternar una/dos mascotas; con el número fijo, alternar quién es el dueño. Probar «mi perro → mis perros» y «su perra → sus perras». Si la persona no se entiende por el contexto, usar «de Mara». Ofrecer acceso al recurso existente `agreement` de la biblioteca para artículos y concordancia. Usar `u1-names` como apoyo optativo si hace falta presentar una persona; `describir-a-alguien` solo estará disponible tras publicarse U3. No duplicar fichas ni dejar enlaces rotos.

## Practise · Comprensión que prepara la misión

**Escucha guiada, dos voces. Guion de trabajo:**
- Mara: «Tengo una gata. Se llama Nube».
- Inés: «Soy Inés, la prima de Mara. El lunes por la tarde cuido a Nube».
- Mara: «Mi hermano Teo alimenta a Nube por la mañana».
- Inés: «Sí. Por la tarde yo cuido a Nube».

Pasada 1: «¿De qué animal hablan?» (gata; distractores: perra, coneja). Pasada 2: unir **Inés → cuida por la tarde** y **Teo → alimenta por la mañana**. Tras contestar o elegir «Ver transcripción», ofrecer el texto para comprobar indicios. Nube es la gata de la escucha de ensayo y del contraste femenino de Explore. Coco es el perro del contraste masculino, la misión y Play. Presentar cada contexto de forma explícita.

Seguir con una lectura breve y una transformación: «Hay un gato en casa de Mara. El gato es de Mara» → «Es su gato» → «Son sus gatos». Cerrar con dos frases sobre un personaje inventado usando un parentesco y una acción. No solicitar nombres ni detalles reales.

## Communicate · Turno de cuidado

**Cartel ficticio del refugio:** «Se busca a una persona para cuidar a Coco. Coco es un perro tranquilo. Necesita un paseo y comida el lunes por la tarde». Las fichas de Inés, Teo y Luz completan los datos. El alumno debe cruzar **día + momento + las dos tareas**, no elegir por personalidad. La variante individual muestra el cartel y todas las fichas; en pareja se pueden repartir. En pantalla, ofrecer el modelo tras la primera elección o como ayuda opcional, con un ejemplo ajeno a Coco.

**Consigna (EN):** Choose who can walk and feed Coco on Monday afternoon. Write a short message to the shelter introducing that person and giving the reason.
**Consigna (ES):** Elige quién puede pasear y alimentar a Coco el lunes por la tarde. Escribe un mensaje breve al refugio: presenta a esa persona y explica por qué la eliges.

**Modelo docente (no visible antes de decidir):** «Hola. Inés es la prima de Mara. Es tranquila. Elijo a Inés porque el lunes por la tarde pasea y alimenta a Coco». Basta una razón comprensible con las tareas y el momento; no exigir coincidencia literal ni penalizar dos veces un mismo error. Caso de prueba: mismo día pero mañana no vale; mismo turno pero solo comida tampoco.

## Play · Cambia el turno

Repetir la dinámica una vez con condiciones distintas, no solo nombres cambiados. Segunda ronda: Coco necesita las dos tareas el martes por la tarde. Las fichas nuevas contienen una persona con ambas tareas en el turno exacto, otra con una tarea y otra con las dos en el día anterior. Responder y recibir feedback sobre la pista que faltó, sin cronómetro. Los dos casos están en `turnos-coco.json`; comprobar un único acierto por ronda. Renderizar en orden estable con teclado y evitar que el turno aprendido se convierta en atajo.

## Producción, cultura y próximos pasos

- Ecuador: crear una versión original del cartel atribuida explícitamente a un refugio y personajes ficticios de Quito. Comparar qué información aparece en ese cartel y en uno irlandés ficticio (animal, tareas, contacto), no hacer generalizaciones sobre familias o mascotas en Ecuador. No introducir el aviso cultural como requisito de comprensión léxica.
- Inventario: cotejar días de U2 solo si se necesitan palabras sueltas y coinciden exactamente. No empalmar clips aislados dentro del diálogo, ni usar `tranquilo` de U3 como dependencia del primer prototipo. Para grabar: voces diferenciadas, confirmación de saldo, guion congelado y primera escucha a 0,75×–0,80× efectivos; conservar la toma natural y ofrecer el selector. Si el alumnado elige la versión en español, no mostrar traducciones por defecto.
- Siguiente implementación: vista local de Learn A y contraste un/el de Explore; añadir datos de casos y pruebas sin mostrar claves al alumnado antes de responder. Después añadir selector y audio real, feedback, estados de las tres modalidades y teclado. No añadir ruta pública ni publicar hasta las pruebas y aprobación.
