// Fictional shifts from the Unit 4 source pack. Keep the fixture in sync.
export const careRounds=[
  {
    "id": "coco-lunes",
    "day": "lunes",
    "time": "tarde",
    "tasks": [
      "pasear",
      "alimentar"
    ],
    "people": [
      {
        "id": "ines",
        "name": "Inés",
        "relation": "la prima de Mara",
        "profile": "Inés es la prima de Mara. Es tranquila. El lunes por la tarde pasea y alimenta a Coco.",
        "slots": [
          {
            "day": "lunes",
            "time": "tarde",
            "tasks": [
              "pasear",
              "alimentar"
            ]
          }
        ]
      },
      {
        "id": "teo",
        "name": "Teo",
        "relation": "el hermano de Mara",
        "profile": "Teo es el hermano de Mara. Es amable. El lunes por la mañana pasea y alimenta a Coco.",
        "slots": [
          {
            "day": "lunes",
            "time": "mañana",
            "tasks": [
              "pasear",
              "alimentar"
            ]
          }
        ]
      },
      {
        "id": "luz",
        "name": "Luz",
        "relation": "una amiga de Mara",
        "profile": "Luz es una amiga de Mara. Es simpática. El lunes por la tarde alimenta a Coco.",
        "slots": [
          {
            "day": "lunes",
            "time": "tarde",
            "tasks": [
              "alimentar"
            ]
          }
        ]
      }
    ],
    "answer": "ines"
  },
  {
    "id": "coco-martes",
    "day": "martes",
    "time": "tarde",
    "tasks": [
      "pasear",
      "alimentar"
    ],
    "people": [
      {
        "id": "ines",
        "name": "Inés",
        "relation": "la prima de Mara",
        "profile": "Inés es la prima de Mara. Es tranquila. El martes por la tarde pasea a Coco.",
        "slots": [
          {
            "day": "martes",
            "time": "tarde",
            "tasks": [
              "pasear"
            ]
          }
        ]
      },
      {
        "id": "teo",
        "name": "Teo",
        "relation": "el hermano de Mara",
        "profile": "Teo es el hermano de Mara. Es amable. El martes por la tarde pasea y alimenta a Coco.",
        "slots": [
          {
            "day": "martes",
            "time": "tarde",
            "tasks": [
              "pasear",
              "alimentar"
            ]
          }
        ]
      },
      {
        "id": "luz",
        "name": "Luz",
        "relation": "una amiga de Mara",
        "profile": "Luz es una amiga de Mara. Es simpática. El lunes por la tarde pasea y alimenta a Coco.",
        "slots": [
          {
            "day": "lunes",
            "time": "tarde",
            "tasks": [
              "pasear",
              "alimentar"
            ]
          }
        ]
      }
    ],
    "answer": "teo"
  }
];
export function careResult(round,id){
 const p=round.people.find(person=>person.id===id);
 if(!p)return null;
 const sameDay=p.slots.filter(slot=>slot.day===round.day);
 if(!sameDay.length)return 'day';
 const sameTurn=sameDay.filter(slot=>slot.time===round.time);
 if(!sameTurn.length)return 'time';
 return round.tasks.every(task=>sameTurn.some(slot=>slot.tasks.includes(task)))?'match':'tasks';
}
