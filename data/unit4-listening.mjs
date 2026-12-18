// Enable the relative path only after the final local MP3 has been verified.
export const nubeRecording='assets/audio/unit4/nube.mp3';
// These are pronunciation models, not the Nube comprehension recording.
export const unit4Models={
 people:{text:'Soy Inés, la prima de Mara.',recording:'assets/audio/unit4/model-people.mp3'},
 pets:{text:'Hay una gata. La gata se llama Nube.',recording:'assets/audio/unit4/model-pets.mp3'},
 possession:{text:'Es el perro de Mara. Es su perro.',recording:'assets/audio/unit4/model-possession.mp3'},
 care:{text:'Yo cuido a Coco. Tú cuidas a Coco. Inés cuida a Coco.',recording:'assets/audio/unit4/model-care.mp3'}
};
export const nubeDialogue = [
 ['Mara','Tengo una gata. Se llama Nube.'],
 ['Inés','Soy Inés, la prima de Mara. El lunes por la tarde cuido a Nube.'],
 ['Mara','Mi hermano Teo alimenta a Nube por la mañana.'],
 ['Inés','Sí. Por la tarde yo cuido a Nube.']
];
export const nubeQuestions = [
 {id:'animal', prompt:['Which animal are they talking about?','¿De qué animal hablan?'],
  options:['Una perra','Una gata','Una coneja'], correct:1,
  ok:['Mara says «Tengo una gata». The cat is called Nube.','Mara dice «Tengo una gata». La gata se llama Nube.'],
  retry:['Listen to Mara’s first sentence. Look for an animal, not a person.','Escucha la primera frase de Mara. Busca un animal, no una persona.']},
 {id:'ines', prompt:['What does Inés do in the afternoon?','¿Qué hace Inés por la tarde?'],
  options:['Pasea a Nube','Alimenta a Nube','Cuida a Nube'], correct:2,
  ok:['Inés says «Por la tarde yo cuido a Nube».','Inés dice «Por la tarde yo cuido a Nube».'],
  retry:['Listen again to what Inés says just after «por la tarde».','Escucha otra vez lo que dice Inés justo después de «por la tarde».']},
 {id:'teo', prompt:['When does Teo feed Nube?','¿Cuándo alimenta Teo a Nube?'],
  options:['Por la mañana','Por la tarde','Por la noche'], correct:0,
  ok:['Mara says «Teo alimenta a Nube por la mañana».','Mara dice «Teo alimenta a Nube por la mañana».'],
  retry:['Listen to Mara’s sentence about her brother. You need the time of day, not the day of the week.','Escucha lo que dice Mara sobre su hermano. Busca el momento del día, no el día de la semana.']}
];
