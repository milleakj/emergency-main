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
    "Fordele: Er mindre tidskrævende, så er en super nem løsning til dig som er i en fart!";
  document.querySelector("#requirement").textContent =
    "Ulemper: Det kan tage flere omgange inden man er tilfreds med resultatet. Det kan også være begrænset hvilken hairstyles du kan lave hvis dine krøller er i meget kritisk tilstand...";
}

document.querySelector("#Hat").addEventListener("click", updateInfoboxHat);

document.querySelector("#Hat").addEventListener("click", updateInfoboxHat);

function updateInfoboxHat() {
  console.log("updateInfoboxHat");
  document.querySelector(".info-text h2").textContent = "TAG EN HAT PÅ!";
  document.querySelector(".info-text .placeholder").textContent =
    "Desperate times call for desperate measures! Når håret har sin helt egen vilje og opfører sig som en lille rebel, er det tid til at gribe til nødplanen: en hue, en kasket – eller en hat med attitude! Style dit hår, så det spiller sammen med din valgte hovedbeklædning, smæk den på hovedet med selvtillid og glem alt om hvad det er der gemmer sig under den!";
  document.querySelector("#efficiency").textContent =
    "Fordele: En løsning der ikke tager mere end 5 minutter.";
  document.querySelector("#requirement").textContent =
    "Ulemper: Det kræver at man har en hat, og en hat som ser godt ud og passer med ens outfit. Måske ikke så fedt at have både dårlig hår- og hat-dag...";
}

// summary

const form = document.querySelector("#webform");

const firstNameOutput = document.querySelector("#first_name_output");
const lastNameOutput = document.querySelector("#last_name_output");
const gmailOutput = document.querySelector("#gmail_output");
const deleOutput = document.querySelector("#dele_output");
const historieOutput = document.querySelector("#historie_output");

function cancelPopup(event) {
  event.preventDefault();
  const invalidField = form.querySelector(":invalid");
  if (invalidField) {
    invalidField.focus();
  }
}

function handleSubmit(event) {
  console.log("handle_submit");
  event.preventDefault();

  const formdata = new FormData(form);

  // Brug de korrekte navne fra HTML-formularen
  const firstName = formdata.get("Fornavn");
  const lastName = formdata.get("Efternavn");
  const email = formdata.get("Gmail"); // <-- rettet
  const dele = formdata.get("Svar"); // radio group
  const historie = formdata.get("historie"); // textarea

  // Sæt værdierne ind i output-felterne
  firstNameOutput.textContent = firstName;
  lastNameOutput.textContent = lastName;
  gmailOutput.textContent = email;
  deleOutput.textContent = dele;
  historieOutput.textContent = historie;

  form.reset();
}

if (form) {
  form.addEventListener("invalid", cancelPopup, true);
  form.addEventListener("submit", handleSubmit);
}
