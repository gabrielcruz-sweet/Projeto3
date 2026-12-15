const numeroSecreto = Math.floor(Math.random() * 10) + 1;
let tentativa = 0;

while (tentativa !== numeroSecreto) {
  do {
    tentativa = Number(prompt("Adivinha o número secreto (1 a 10):"));
  } while (tentativa < 1 || tentativa > 10 || isNaN(tentativa));

  if (tentativa < numeroSecreto) {
    alert("O número secreto é maior!");
  } else if (tentativa > numeroSecreto) {
    alert("O número secreto é menor!");
  }
}

alert("Acertaste! O número secreto era " + numeroSecreto);