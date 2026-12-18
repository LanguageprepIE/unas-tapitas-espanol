# Nube · revisión y producción de audio

La práctica incluye una modalidad de lectura en voz alta. El MP3 final no está integrado y no se simula un reproductor. El guion del alumno está en data/unit4-listening.mjs; el profesor debe leer las cuatro intervenciones dos veces y no proyectar la transcripción antes de responder si evalúa la escucha.

## Inventario y nueva grabación
- Son cuatro intervenciones originales con dos voces. No hay un audio completo aprobado que coincida con el guion en el inventario de U1–U3. No empalmar clips de días, nombres ni frases aproximadas.
- Candidatas para revisión de pronunciación: Laura López (Mara) y María Díaz (Inés), dos voces peninsulares usadas anteriormente en el proyecto. El reparto de voz de estos personajes aún no está aprobado.
- Cotejar el total de caracteres con el coste vigente del modelo y confirmar los créditos de la cuenta antes de pedir tomas. Guardar máster a velocidad natural. Después de montar las voces, revisar que la pausa entre turnos permite identificar quién habla.
- En la web, servir el MP3 localmente y ofrecer selección 0,65× / 0,80× / 1,00× / 1,25× con tono conservado según soporte. Empezar a 0,80× efectivo, sin aplicar una segunda ralentización al máster.
- Aceptación: escuchar de principio a fin y cotejar las cuatro líneas, comprobar reescucha y pausa, velocidad seleccionada, que no se solapen audios, ocultación inicial de la transcripción, manejo con teclado y Safari en iPad real. No inferir el día de la semana de Teo: la grabación indica solo por la mañana.

## Preparación del 13 de diciembre
- El conector localizó a Laura López y María Díaz. La estimación sin cargo de cuatro intervenciones (una toma por intervención con Multilingual v2) devuelve unas 85,7 unidades de crédito del conector. No equivale al saldo de la cuenta ni confirma que el uso esté incluido. No se generó ni se gastó nada.
- El modo grabado ya utiliza el reproductor nativo, el selector compartido y el aviso con alternativa de lectura. Sin el máster se mantiene el modo de lectura en voz alta. Para activarlo, incorporar assets/audio/unit4/nube.mp3 y asignar ese valor a nubeRecording; la compilación rechaza una ruta ajena, un archivo ausente o vacío. Verificar de oído el máster y probar el flujo con el archivo real antes de considerarlo listo.

## Modelos de pronunciación independientes
Separar la escucha de comprensión de los cuatro modelos que acompañan ejemplos ya escritos en Learn A–D. Total: 149 caracteres de guion, sin etiquetas. Revisar voz, coste real y saldo incluido antes de generar.

| Bloque | Archivo bajo assets/audio/unit4/ | Guion exacto |
| --- | --- | --- |
| A · Mi gente | model-people.mp3 | Soy Inés, la prima de Mara. |
| B · Las mascotas | model-pets.mp3 | Hay una gata. La gata se llama Nube. |
| C · ¿De quién es? | model-possession.mp3 | Es el perro de Mara. Es su perro. |
| D · Cuidamos a Coco | model-care.mp3 | Yo cuido a Coco. Tú cuidas a Coco. Inés cuida a Coco. |

El modelo de B no es un recorte del diálogo: cambia «Tengo» por «Hay» y vuelve a nombrar a la gata. Para A, no se debe recortar con pérdida de naturalidad ni reciclar una toma sin verificar. La web no muestra los reproductores de modelo hasta asignar los archivos verificados en unit4Models. Con los MP3 reales: prueba de oído, decodificación, 0,80× inicial y 1×, repetición y Safari/iPad; los modelos no sustituyen el diálogo completo.

## Comprobación técnica antes de publicar
Con Node, FFmpeg y ffprobe disponibles, ejecutar `npm run check:unit4-release` para la candidata privada. El control compila el sitio y verifica en la copia empaquetada cinco MP3 distintos, con el nombre asignado a cada recurso y decodificación completa, las seis rutas de U4 y que un enlace directo a U5 regresa al curso. El borrador sin grabaciones sigue permitiendo compilar normalmente, pero no pasa este control.

Tras revisión y autorización, ejecutar `npm run check:unit4-release -- --public` en la rama de U4 para comprobar además su estado en el catálogo. Revisar también que ya no aparezca la etiqueta de prototipo. Este control técnico no sustituye la revisión de oído, el selector y la reproducción en Safari/iPad real; tampoco despliega ni fusiona la unidad.

## Candidata grabada, 18 de diciembre
Ocho tomas en ElevenLabs, una por texto, Eleven Multilingual v2 a 1×. Laura López: Mara (turnos 1 y 3) y modelos pets, possession y care. María Díaz: Inés (turnos 2 y 4) y modelo people. Se verificó saldo incluido antes de generar; no se modificó el plan ni la facturación. Nube conserva las pausas de las tomas y añade 0,32 s entre turnos; se ajustó el nivel del último turno (+4 dB) y el del modelo pets (−2 dB). No se ralentizó el máster. Nube: 15,02 s; −20,1 dBFS de media y −3,1 dBFS de pico.
Los cinco MP3 pasan la comprobación técnica. Pendiente de revisión humana de pronunciación, ritmo y reproducción en Safari/iPad real; esto no autoriza publicar.
