// Die sleutels- en die note- veranderlikes wat die klavier note stoor
const keys = ['c-key', 'd-key', 'e-key', 'f-key', 'g-key', 'a-key', 'b-key', 'high-c-key', 'c-sharp-key', 'd-sharp-key', 'f-sharp-key', 'g-sharp-key', 'a-sharp-key'];
const notes = [];
keys.forEach(function(key){
  notes.push(document.getElementById(key));
})
// Funksie wat die kleur van die note gaan verander
function keyPlay (event) {
  event.target.style.backgroundColor = '#6df0c2'; 
}
// Funksie wat die note gaan terug verander na hulle verstek kleur toe
function keyReturn (event) {
  event.target.style.backgroundColor = '';
}
function eventAssignment (note) {
  note.onmousedown = function (event) {
    keyPlay(event); 
  }
  note.onmouseup = function () {
    keyReturn(event); 
  }
}
// Die lus wat die array deur die funksies stuur
notes.forEach(eventAssignment); 

// Hierdie veranderlikes stoor die knoppie(s) wat die gebruiker na die volgende lirieke neem
let nextOne = document.getElementById('first-next-line');
let nextTwo = document.getElementById('second-next-line');
let nextThree = document.getElementById('third-next-line');
let startOver = document.getElementById('fourth-next-line');
// Hierdie veranderlike stoor die '-END' liriek element
let lastLyric = document.getElementById('column-optional');
// Hierdie steek die aanvanklike 'volgende' knoppie(s) weg, behalwe die 1ste - die geel knoppie op die blad. 
nextTwo.hidden  = true;
nextThree.hidden = true;
startOver.hidden = true;
// Die eerste vorderings knoppie
nextOne.onclick = function () {
  nextTwo.hidden = false; 
  nextOne.hidden = true; 
  document.getElementById('letter-note-five').innerHTML = 'D'; 
  document.getElementById('letter-note-six').innerHTML = 'C'; 
}
// Die tweede vorderings knoppie
nextTwo.onclick = function () {
  nextThree.hidden = false; 
  nextTwo.hidden = true;
  document.getElementById('word-five').innerHTML = 'DEAR'; 
  document.getElementById('word-six').innerHTML = 'FRI-';
  lastLyric.style.display = 'inline-block';
  document.getElementById('letter-note-three').innerHTML = 'G'; 
  document.getElementById('letter-note-four').innerHTML = 'E';
  document.getElementById('letter-note-five').innerHTML = 'C';
  document.getElementById('letter-note-six').innerHTML = 'B';
}
// Die derde vorderings knoppie
nextThree.onclick = function () {
  nextThree.hidden = true; 
  startOver.hidden = false;
  document.getElementById('word-one').innerHTML = 'HAP-';
  document.getElementById('word-two').innerHTML = 'PY';
  document.getElementById('word-three').innerHTML = 'BIRTH';
  document.getElementById('word-four').innerHTML = 'DAY';
  document.getElementById('word-five').innerHTML = 'TO';
  document.getElementById('word-six').innerHTML = 'YOU!';
  //die sleutel note met die laaste strofe
  document.getElementById('letter-note-one').innerHTML = 'F'; 
  document.getElementById('letter-note-two').innerHTML = 'F'; 
    document.getElementById('letter-note-three').innerHTML = 'E'; 
  document.getElementById('letter-note-four').innerHTML = 'C';
  document.getElementById('letter-note-five').innerHTML = 'D';
  document.getElementById('letter-note-six').innerHTML = 'C';
}
// Hierdie hanteer die event handler property en funksie vir die oor-begin knoppie
startOver.onclick = function() {
  nextOne.hidden = false;
  startOver.hidden = true;
    document.getElementById('word-one').innerHTML = 'HAP-';
  document.getElementById('letter-note-one').innerHTML = 'G';
  document.getElementById('word-two').innerHTML = 'PY';
  document.getElementById('letter-note-two').innerHTML = 'G';
  document.getElementById('word-three').innerHTML = 'BIRTH-';
  document.getElementById('letter-note-three').innerHTML = 'A';
  document.getElementById('word-four').innerHTML = 'DAY';
  document.getElementById('letter-note-four').innerHTML = 'G';
  document.getElementById('word-five').innerHTML = 'TO';
  document.getElementById('letter-note-five').innerHTML = 'C';
  document.getElementById('word-six').innerHTML = 'YOU!';
  document.getElementById('letter-note-six').innerHTML = 'B';
  lastLyric.style.display = 'none'; 
}
/*Moet kyk of ek kan terug kom om hierdie blokke kode te vereenvoudig wat die DOM hanteer*/