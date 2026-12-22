export const recordings=["Hola, soy Vera. En mi familia somos cuatro personas. Mi madre, mi abuela, mi hermano y yo. Mi hermano se llama Nico. Es muy divertido.","Me llamo Dani. No tengo hermanos. Tengo dos gatos y una perrita. Se llama Chispa. Es blanca y tiene las orejas negras. Mi padre y yo paseamos con Chispa."];
export const units4=[
 ['learn','Learn','Aprende','Meet Vera’s family','Conoce a la familia de Vera'],
 ['explore','Explore','Explora','Change the narrator','Cambia la voz del álbum'],
 ['practise','Practise','Practica','Find the right pet','Encuentra la mascota'],
 ['communicate','Communicate','Comunica','Interview a classmate','Entrevista a un compañero'],
 ['play','Play','Juega','Solve the photo mystery','Resuelve el misterio de la foto']
];
export const names=['Rosa','Nico','Vera','Elena'];
export const roles=[
 ['yo','mi nieto','mi nieta','mi hija'],
 ['mi abuela','yo','mi hermana','mi madre'],
 ['mi abuela','mi hermano','yo','mi madre'],
 ['mi madre','mi hijo','mi hija','yo']
];
export const gloss=[
 ['me','my grandson','my granddaughter','my daughter'],
 ['my grandmother','me','my sister','my mother'],
 ['my grandmother','my brother','me','my mother'],
 ['my mother','my son','my daughter','me']
];
export const lexicon=[
 ['el padre · la madre','father · mother'],['los padres','parents / fathers'],['el hijo · la hija','son · daughter'],['el hermano · la hermana','brother · sister'],['los hermanos','siblings / brothers'],['el abuelo · la abuela','grandfather · grandmother'],['el nieto · la nieta','grandson · granddaughter'],['el tío · la tía','uncle · aunt'],['el primo · la prima','cousin'],['el padrastro · la madrastra','stepfather · stepmother'],['el perro · la perra','dog · female dog'],['el gato · la gata','cat · female cat'],['el conejo','rabbit'],['el pez','fish'],['la tortuga','tortoise / turtle'],['el pájaro','bird']
];
export const frames=[
 ['¿Cuántas personas hay en tu familia?','How many people are in your family?','En mi familia somos cuatro personas.','There are four of us in my family.'],
 ['¿Tienes hermanos?','Do you have any siblings?','Tengo un hermano. No tengo hermanas.','I have a brother. I have no sisters.'],
 ['¿Cómo es tu familia?','What is your family like?','Mi familia es divertida.','My family is fun.'],
 ['¿Tienes mascotas?','Do you have any pets?','Sí, tengo un perro. / No tengo mascotas.','Yes, I have a dog. / I have no pets.']
];
// Prompt, choices, index, then the reason shown after solving or as a retry clue.
export const tasks={
 count:['¿Cuántas personas hay en la familia de Vera?',['Tres','Cuatro','Cinco'],1,'Count Vera too. A pet is part of the family, but persona means a person.','Cuenta también a Vera. Una mascota es parte de la familia, pero no es una persona.'],
 who:['¿Cómo es Nico?',['Divertido','Tímido','Tranquilo'],0,'Listen to the last adjective. Divertido means fun.','Escucha el último adjetivo. Divertido significa que hace reír.'],
 sibling:['Vera y Nico son…',['primos','tíos','hermanos'],2,'They have the same mother. Hermanos can include a girl and a boy.','Tienen la misma madre. Hermanos puede incluir a una chica y a un chico.'],
 pet:['«Tengo una perrita». ¿Qué mascota tengo?',['Una gata','Una perra','Una tortuga'],1,'Look for the stem perr-. The ending can suggest affection.','Busca la raíz perr-. La terminación puede expresar cariño.'],
 royal:['La infanta Sofía es…',['la madre de Leonor','la abuela de Leonor','la hermana de Leonor'],2,'Both daughters have the same parents. Notice the two different people called Sofía.','Las dos hijas tienen los mismos padres. Hay dos personas distintas que se llaman Sofía.'],
 relation:['Elena habla. «Vera y Nico son…»',['mis hermanos','mis hijos','mis nietos'],1,'Elena is their mother. Use hijos for a son and a daughter together.','Elena es su madre. Usamos hijos para un hijo y una hija juntos.'],
 owner:['«Las gatas de Vera» →',['sus gatas','su gata','sus gatos'],0,'Keep the feminine plural noun. The number of cats determines su or sus.','Conserva el femenino plural. El número de gatas determina si usamos su o sus.'],
 verb:['Rosa y yo ___ al perro.',['cuidan','cuido','cuidamos'],2,'Rosa and I = we. The ending for we is -amos.','Rosa y yo equivale a nosotros o nosotras. La terminación es -amos.'],
 ears:['¿Cómo es Chispa?',['Blanca, con las orejas negras','Negra, con las orejas blancas','Toda blanca'],0,'Listen for the colour after orejas (ears), then check the first colour.','Fíjate en el color después de orejas y comprueba el primer color.'],
 cats:['¿Qué mascotas tiene Dani?',['Una gata y dos perros','Dos gatos y una perrita','Dos perros y dos gatos'],1,'Listen for the number immediately before gatos. Perrita is singular.','Escucha el número que va delante de gatos. Perrita está en singular.'],
 walk:['¿Quién pasea con Chispa?',['Dani y su hermano','Dani y su madre','Dani y su padre'],2,'The ending -amos includes Dani. Who is the other person in the last sentence?','La terminación -amos incluye a Dani. ¿A quién más menciona en la última frase?'],
 poster:['¿Qué necesita Miel?',['Una casa sin perros','Una casa con perros','Una casa sin gatos'],0,'Sin means without. Check the sentence starting with Busco.','Sin indica ausencia. Mira la frase que empieza por Busco.'],
 home:['¿Qué familia encaja mejor?',['Ana tiene un perro y un gato.','Leo no tiene perros y está en casa por la tarde.','Paz no tiene mascotas y trabaja toda la tarde fuera de casa.'],1,'Check both conditions. No dogs AND someone at home in the afternoon.','Comprueba las dos condiciones. Sin perros y con alguien en casa por la tarde.'],
 evidence:['¿Qué frase indica la edad?',['Soy pequeña.','Soy cariñosa.','Soy una gatita de cinco meses.'],2,'Size is not age. Look for a number and a unit of time.','El tamaño no indica la edad. Busca un número y una unidad de tiempo.']
};
export const pages={
 learn:[
 ['A · Los retratos',['sibling','mother','many']],
 ['B · ¿De quién hablamos?',['relation','sister','grand']],
 ['C · En mi familia somos…',['we','count','who']],
 ['D · También son de la familia',['pet','walk','colour']],
 ['E · Un álbum que viaja',['royal','andes']]],
 explore:[['Cuatro voces',['voice']],['La foto imposible',['scene']],['Los posesivos',['owner']],['El taller de verbos',['verb']]],
 practise:[
 ['La familia',['sort','dad','sis','cousin','gran','babies','fishes','parents']],
 ['¿De quién es?',['write1','write2','yours','mine','both','hers','order','niece']],
 ['Dos mensajes',['topic','vname','vgran','vtotal','cats','ears','dani','walking']],
 ['Una casa para Miel',['poster','home','evidence','afternoon','reason','age']],
 ['El pie de foto',['write3','look','family','only','counting','small','action','negative']]]
};
export const gaps={
 write1:['Vera → «Nico es ___ hermano».','mi','One brother, speaking as Vera.','Vera habla de un hermano.'],
 write2:['Elena → «Vera y Nico son ___ hijos».','mis','Elena is talking about two children of her own.','Elena habla de dos hijos suyos.'],
 write3:['Vera y yo ___ con el perro. (pasear)','paseamos','Include yourself. Replace -ar with -amos.','Tú también participas. Cambia -ar por -amos.']
};
const gapRows=`mother|Vera → Elena es mi ___.|madre|mother|Es hija de Rosa.
grand|Rosa es la madre ___ Elena.|de|Put the relationship before the name.|Primero la relación, luego el nombre.
we|Mi madre, mi hermana y yo. En mi familia ___ tres.|somos|Include yourself in the count.|Tú también formas parte del grupo.
colour|Chispa es de color blanco. Es ___.|blanca|Match the feminine noun perrita.|Concuerda con perrita.
dad|Elena es mi madre. Mi papá es mi ___.|padre|Think of the word for father.|Es el masculino de madre.
sis|Nico → Vera es mi ___.|hermana|Same mother, female sibling.|Los dos son hijos de Elena.
cousin|La hija de mi tía es mi ___.|prima|A female cousin.|Su madre es tu tía.
gran|Vera → Rosa es mi ___.|abuela|Your mother’s mother.|La madre de tu madre.
babies|Un hijo y una hija → dos ___.|hijos|Use a mixed plural.|Usa el plural del grupo mixto.
fishes|Un pez → tres ___.|peces|Remember lápiz → lápices.|Cambia z por c antes de -es.
parents|Mi madre y mi padre → mis ___.|padres|Use the plural for parents.|Usa el plural de padre.
yours|Tú tienes dos hermanas. Son ___ hermanas.|tus|Your, before a plural.|Hablas con la persona que tiene dos hermanas.
mine|Corrige «mi hermanos» → ___ hermanos.|mis|My needs an s before a plural.|El sustantivo está en plural.
both|Vera y Nico tienen un perro. Es ___ perro.|su|Count the dogs, not the owners.|Solo hay un perro.
hers|Las mascotas de Elena → ___ mascotas.|sus|How many pets?|Hay varias mascotas.
order|Vera’s brother → el ___ de Vera.|hermano|Relationship first.|Es hijo de Elena.
niece|Elena → Vera es mi ___.|hija|Speak as her mother.|Habla como su madre.
vname|¿Cómo se llama el hermano de Vera?|Nico|Listen after se llama.|Escucha después de se llama.
vtotal|Vera → En mi familia somos ___. (letras / words)|cuatro|Listen for the number, including Vera.|Incluye a Vera.
age|Miel tiene ___ meses. (letras / words)|cinco|Look next to meses.|Busca la palabra antes de meses.
look|Mi hermano tiene las orejas pequeñas. Chispa tiene las orejas ___. (negro)|negras|Feminine plural.|Concuerda con las orejas.
family|Mi familia es ___. (divertido)|divertida|Familia is one feminine noun.|Familia es femenino singular.
only|Eva → No tengo hermanos. Soy hija ___.|única|Remember the accent on ú.|Lleva tilde en la u.
counting|En la foto ___ cuatro personas. (hay / tengo)|hay|Say what is there.|Indica qué aparece en la foto.
small|Un gato pequeño → un ___. (-ito)|gatito|Replace the last vowel.|Quita la o y añade -ito.
action|Tú ___ a tu perro. (cuidar)|cuidas|The tú ending is -as.|Con tú se usa -as.
negative|Tengo un gato. → ___ tengo gatos. (negación)|No|Negation goes before the verb.|La negación va delante del verbo.`;
for(const row of gapRows.split('\n')){
 const [key,p,a,en,es]=row.split('|');gaps[key]=[p,a,en,es];
}
Object.assign(tasks,{
 many:['Marta tiene un hermano y una hermana. Tiene…',['dos hermanos','dos hermanas','un hermano y un primo'],0,'A mixed group can be hermanos.','Hermanos puede incluir a chicos y chicas.'],
 sister:['Nico → «Vera es…»',['mi madre','mi hermana','mis hermanas'],1,'One female sibling.','Una sola hermana.'],
 andes:['En la postal de Quito hay…',['un desierto','montañas','una playa'],1,'Look behind the family.','Mira detrás de la familia.'],
 voice:['Rosa habla de Vera. Dice…',['mi hija','mi nieta','mi hermana'],1,'Follow two generations.','Sigue dos generaciones.'],
 scene:['Nico y yo, con dos gatos. ¿Cuántas personas somos?',['Dos','Tres','Cuatro'],0,'Count the people including yourself.','Cuenta a las personas, incluyéndote.'],
 topic:['Vera habla de…',['su colegio','su familia','su cumpleaños'],1,'Listen for a group of relatives.','Escucha las relaciones familiares.'],
 vgran:['¿A quién menciona Vera?',['A su abuela','A su tía','A su prima'],0,'Listen to the list after madre.','Escucha la lista después de madre.'],
 dani:['Dani…',['tiene una hermana','tiene un hermano','no tiene hermanos'],2,'Listen for the negative.','Busca la negación.'],
 walking:['Dani pasea con Chispa y…',['su madre','su padre','su tío'],1,'Who does he name before y yo?','¿A quién menciona antes de «y yo»?'],
 afternoon:['¿Cuándo necesita compañía Miel?',['Por la tarde','Por la mañana','Por la noche'],0,'Look for a time of day.','Busca una parte del día.'],
 reason:['Paz no tiene mascotas. ¿Por qué no encaja?',['Tiene dos perros.','Está fuera por la tarde.','Tiene un gato.'],1,'Check the second condition.','Comprueba la segunda condición.']
});
export const familyResources=[
 ['familia','vocabulary','Family members','La familia','madre padre hermano hermana hijos primos grandparents parents siblings abuelo abuela nietos tíos','Meet three generations.','Conoce tres generaciones.'],
 ['mascotas','vocabulary','Pets','Las mascotas','perro gato pez peces mascota dog cat diminutivos','Describe a pet and show affection.','Describe a una mascota y expresa cariño.'],
 ['posesivos','grammar','Possessives and relationships','Posesivos y relaciones','mi mis tu tus su sus de family','Change the speaker and the group size.','Cambia la voz y el número.'],
 ['verbos-ar','grammar','Regular -ar verbs','Verbos regulares en -ar','pasear cuidar presente verb endings','Find the stem and choose an ending.','Busca la raíz y elige una terminación.']
].map(([id,type,a,b,t,en,es])=>({id,type,title:[a,b],tags:t.split(' '),quick:[en,es],unit:'4',level:'1st-year'}));
