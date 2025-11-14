document
  .querySelector("#Tagbad")
  .addEventListener("click", updateInfoboxTagbad);

function updateInfoboxTagbad() {
  console.log("updateInfoboxTagbad");
  document.querySelector(".info-text h2").textContent = "TAG ET BAD";
  document.querySelector(".info-text .placeholder").textContent =
    "Et bad kan redde dagen – og dine krøller! Er dine krøller på vej i alle verdenshjørner – nord, syd, øst og vest? Så er lidt vand måske alt, der skal til for at få styr på tropperne. Når håret er fugtet og har fået ro på, kan du nemt smække det op i en hårklemme eller vælge en hurtig og sød frisure. Ingen vil ane, at du for få minutter siden lignede en uldtot på eventyr! Har du lidt ekstra tid og lyst til at forkæle dine lokker? Så hiv fat i dine yndlingsprodukter, giv krøllerne lidt kærlighed og brug diffuseren – så sidder de kniv skarpt!";
  document.querySelector("#efficiency").textContent =
    "Fordele: Dit hår får en “ny start”, så 9 ud af 10 gange kommer du til at stå med hår, der ser hundrede gange bedre ud end før.";
  document.querySelector("#requirement").textContent =
    "Ulemper: Kræver at du har tid på hænderne. Krøller tager jo sin skønne tid at pleje i bruseren.";
}

document.querySelector("#Hår").addEventListener("click", updateInfoboxHår);

function updateInfoboxHår() {
  console.log("updateInfoboxHår");
  document.querySelector(".info-text h2").textContent = "SÆT DET OP!";
  document.querySelector(".info-text .placeholder").textContent =
    "Rigtig dejlig nem måde at sætte dine krøller på plads hvis de ikke opfører sig ordenligt. En hår elastik og en børste kan være din bedste ven! Sæt det op i en lav eller høj hæstehale, lav en super sleek knold, eller lav en sød fletning i håret. Der er 1000 vis af muligheder! Krøllerne er mere eller mindre gemt væk, så du kan gå rundt uden der er nogen der ved du har en dårlig hår dag.";
  document.querySelector("#efficiency").textContent =