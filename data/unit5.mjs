export const plans = {
  "S": {
    "grid": [
      [
        "dormitorio",
        "baño",
        "cocina"
      ],
      [
        "escritorio",
        "entrada",
        "salón"
      ]
    ],
    "mochila": {
      "habitación": "salón",
      "posición": "debajo",
      "mueble": "mesa"
    }
  },
  "D": {
    "grid": [
      [
        "dormitorio",
        "cocina",
        "baño"
      ],
      [
        "salón",
        "entrada",
        "escritorio"
      ]
    ],
    "mochila": {
      "habitación": "salón",
      "posición": "encima",
      "mueble": "mesa"
    }
  }
};

export const listening = [
 ['Álex','Hola, Sofía. ¿Eres de Santiago?'],
 ['Sofía','No, soy de Valparaíso, pero vivo en Santiago.'],
 ['Álex','Ya estoy en la entrada. ¿Dónde está el baño?'],
 ['Sofía','Está enfrente de la entrada. Mi mochila está debajo de la mesa del salón.'],
 ['Álex','Vale. ¿Y dónde está la cocina?'],
 ['Sofía','Al lado del salón. Nos vemos allí.']
];

export function oppositeEntrance(plan) {
 const [back,front]=plan.grid;
 return back[front.indexOf('entrada')];
}

export const homes = {
 salón:['living room','el salón'], cocina:['kitchen','la cocina'], baño:['bathroom','el baño'],
 dormitorio:['bedroom','el dormitorio'], escritorio:['study','el escritorio'], entrada:['entrance','la entrada']
};

export const items = {
 speakHome:['Álex: «Yo ___ en Dublín».','Álex: «Yo ___ en Dublín».',['vives','vivo','vive'],'vivo','Álex is speaking about himself.','Álex habla de sí mismo.'],
 askHome:['Álex → Sofía: «¿Tú ___ en Santiago?».','Álex → Sofía: «¿Tú ___ en Santiago?».',['vive','vivo','vives'],'vives','Álex is asking the person in front of him.','Álex pregunta a la persona que tiene delante.'],
 reportHome:['Álex, about Sofía: «Sofía ___ en Santiago».','Álex, sobre Sofía: «Sofía ___ en Santiago».',['vives','vive','vivo'],'vive','This time Álex is talking about Sofía, not to her.','Ahora Álex habla de Sofía, no con ella.'],
 reportMeal:['Álex, about Sofía: «Sofía ___ en el salón».','Álex, sobre Sofía: «Sofía ___ en el salón».',['comes','como','come'],'come','Comer and vivir use the same ending here. Who is the sentence about?','Comer y vivir usan la misma terminación aquí. ¿De quién habla la frase?'],
 origin:['Where is Sofía from?','¿De dónde es Sofía?',['Valparaíso','Santiago','Dublín'],'Valparaíso','Look after «soy de» for her place of origin.','Busca el lugar de origen después de «soy de».'],
 residence:['Where does Sofía live?','¿Dónde vive Sofía?',['Valparaíso','Santiago','Dublín'],'Santiago','Look after «vivo en» for where she lives.','Busca dónde vive después de «vivo en».'],
 fixResidence:['Correct «Vivo de Santiago»: Vivo ___ Santiago.','Corrige «Vivo de Santiago»: Vivo ___ Santiago.',['a','de','en'],'en','Use «de» with «soy» for origin; use a different preposition for where someone lives.','Usa «de» con «soy» para el origen; para indicar dónde vive alguien, usa otra preposición.'],
 introduce:['En casa ___ una cocina.','En casa ___ una cocina.',['hay','está','es'],'hay','You are introducing a room for the first time.','Presentas una habitación por primera vez.'],
 locate:['La cocina ___ al lado del salón.','La cocina ___ al lado del salón.',['hay','está','es'],'está','This tells us where the room is.','Esto indica dónde queda la habitación.'],
 describe:['La cocina ___ pequeña.','La cocina ___ pequeña.',['hay','está','es'],'es','Here pequeña describes the room.','Aquí «pequeña» describe la habitación.'],
 reading:['Which home has the kitchen opposite the entrance?','¿En qué vivienda queda la cocina enfrente de la entrada?',['S · Santiago','D · Dublín'],'D · Dublín','Find «la cocina» and «enfrente» together.','Busca «la cocina» y «enfrente» juntas.'],
 city:['Where does Sofía live?','¿Dónde vive Sofía?',['Dublín','Santiago','Valparaíso'],'Santiago','Listen for «vivo en».','Escucha «vivo en».'],
 object:['Which object does Sofía mention?','¿Qué objeto menciona Sofía?',['una silla','un libro','una mochila'],'una mochila','Listen for the object Sofía says is hers.','Escucha qué objeto dice Sofía que es suyo.'],
 bath:['What is opposite the entrance?','¿Qué queda enfrente de la entrada?',['la cocina','el baño','el salón'],homes[oppositeEntrance(plans.S)][1],'Listen for the reply to «¿Dónde está el baño?».','Escucha la respuesta a «¿Dónde está el baño?».'],
 kitchen:['What is next to the living room?','¿Qué está al lado del salón?',['el baño','el dormitorio','la cocina'],'la cocina','Listen to the last two turns.','Escucha las dos últimas intervenciones.'],
 bag:['Where is the backpack in home S?','¿Dónde está la mochila en la vivienda S?',['encima de la mesa','debajo de la mesa','al lado del sofá'],plans.S.mochila.posición+' de la mesa','Listen for the words just before «de la mesa».','Escucha las palabras que van justo antes de «de la mesa».'],
 retain:['Which note is still true?','¿Qué indicación sigue siendo cierta?',['Está debajo de la mesa.','Está en el salón.'],'Está en el salón.','Check the room and the position separately.','Comprueba por separado la habitación y la posición.'],
 rewrite:['How should you change the other note?','¿Cómo cambiarías la otra indicación?',['Está al lado del sofá.','Está encima de la mesa.','Está debajo de la mesa.'],'Está '+plans.D.mochila.posición+' de la mesa.','Compare where the backpack is in relation to the table.','Compara la posición de la mochila respecto a la mesa.'],
 transfer:['What is now opposite the entrance?','¿Qué queda ahora enfrente de la entrada?',['el baño','la cocina','el salón'],homes[oppositeEntrance(plans.D)][1],'Look at the same column as the entrance, in the far row.','Mira la misma columna de la entrada, en la fila del fondo.']
};
