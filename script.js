const numeroSecreto = Math.floor(Math.random() * 11);

function verificar() {
  const palpite = document.getElementById("palpite").value;
  const resultado = document.getElementById("resultado");

  if (palpite === "") {
    resultado.textContent = "Digite um número!";
    resultado.style.color = "red";
    return;
  }

  if (parseInt(palpite) === numeroSecreto) {
    resultado.textContent = " Parabéns! Você acertou!";
  } else {
    resultado.textContent = " Errou! Tente novamente.";
  }
}

