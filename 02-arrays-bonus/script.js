const teachers = [
  'Nathan',
  'Ed',
  'Fabio',
  'Phil',
  'Carlo',
  'Lewis',
  'Luca'
]; // NON MODIFICARE QUESTA VARIABILE

let length = teachers.length;

// 1. Inverti l'ordine degli insegnanti nell'array teachers
// e salva il risultato nella variabile reversedTeachers
for(let i = length - 1; i >= 0; i--)
{
  teachers.push(teachers[i]);
}

for(let i = 0; i < length; i++)
{
  teachers.shift();
}

const reversedTeachers = teachers;

// 2. Crea un nuovo array chiamato 'longNames' che contenga solo gli insegnanti
// con un nome di lunghezza maggiore o uguale a 5 caratteri
const longNames = [];
for(let i = 0; i < length; i++)
{
  if(teachers[i].length >= 5)
  {
    longNames.push(teachers[i]);
  }
}

// 3. Rimuovi 'Ed' dall'array teachers
let ed = 0;

for(let i = 0; i < length; i++)
{
  if(teachers[i + ed] !== "Ed")
  {
    teachers[i] = teachers[i + ed];
  }
  else
  {
    ed = ed + 1;
    i = i - 1;
  }
}

for(let i = 0; i < ed; i++)
{
  teachers.pop();
}

// 4. Verifica se 'Fabio' è presente nell'array teachers
// e salva il risultato nella variabile isFabioPresent
let fabio = false;
for(let i = 0; i < length && fabio === false; i++)
{
  if(teachers[i] === "Fabio")
  {
    fabio = true;
  }
}
const isFabioPresent = fabio;

// 5. Unisci tutti gli insegnanti nell'array teachers in una stringa  separata da virgole e salvala nella variabile teachersString
let tempString = "";

for(let i = 0; i < length - 1; i++)
{
  let name = teachers[i];
  tempString = tempString + `${name}, `;
  //teachersString.concat(`${name}, `);
}
tempString = tempString + `${teachers[length - 1]}`;

const teachersString = tempString;