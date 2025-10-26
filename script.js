//informazione su utente chilometri e sconti//

//chiedi all'utente i chilometri da inserire//
const chilometri = parseFloat(promt("inserire i chilometri da percorrere:"));

//chiedere di inserire l'età//
const età = parseInt(prompt("inserire la sua età:"));

//calcolare il prezzo del biglietto//
const prezzoPerChilometro = 0.21;
let prezzoBiglietto = chilometri * prezzoPerChilometro;

//applicare sconti in base all'età//
if (età < 18) {
    prezzoBiglietto *= 0.8; //sconto del 20%
    } else if (età >= 65) {
        prezzoBiglietto *= 0.6; //sconto del 40%
}

       //input//
       
// mostrare il prezzo finale//
prezzoBiglietto = prezzoBiglietto.toFixed(2);
alert("il prezzo finale del biglietto è: " + prezzoBiglietto + " euro");


