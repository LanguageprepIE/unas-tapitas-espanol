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
 poster:['¿Qué necesita Miel?',['Una casa sin perros','Una casa con perros','Una casa sin gatos'],0,'Sin means without. Check the line starting with Busco.','Sin indica ausencia. Mira la frase que empieza por Busco.'],
 home:['¿Qué familia encaja mejor?',['Ana tiene un perro y un gato.','Leo no tiene perros y está en casa por la tarde.','Paz no tiene mascotas y trabaja toda la tarde fuera de casa.'],1,'Check both conditions. No dogs AND someone at home in the afternoon.','Comprueba las dos condiciones. Sin perros y con alguien en casa por la tarde.'],
 evidence:['¿Qué frase indica la edad?',['Soy pequeña.','Soy cariñosa.','Tengo cinco meses.'],2,'Size is not age. Look for a number and a unit of time.','El tamaño no indica la edad. Busca un número y una unidad de tiempo.']
};
export const pages={
 learn:[['La foto',['count','who']],['La familia',['sibling']],['Las mascotas',['pet']],['Quito y Madrid',['royal']]],
 explore:[['¿Quién habla?',['relation']],['El, la, los, las',['sort']],['¿De quién es?',['owner']],['¿Quién cuida?',['verb']]],
 practise:[['Un mensaje',['cats','ears','walk']],['En adopción',['poster','home','evidence']],['El pie de foto',['write1','write2','write3']]]
};
export const gaps={
 write1:['Vera → «Nico es ___ hermano».','mi','One brother, speaking as Vera. Use the singular form of mis.','Un hermano. Hablas como Vera. Usa el singular de mis.'],
 write2:['Elena → «Vera y Nico son ___ hijos».','mis','Elena is speaking about her own children. Make mi plural.','Elena habla de sus propios hijos. Pon mi en plural.'],
 write3:['Nico → «Vera y yo ___ con el perro». (pasear)','paseamos','Drop -ar. Add the ending for nosotros to pase-.','Quita -ar. Añade a pase- la terminación de nosotros.']
};
