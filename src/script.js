const { DateTime } = luxon;

function calcularIdade(){
    const pegarData = document.getElementById("data").value;
    const nascimento = DateTime.fromFormat(pegarData, "dd/MM/yyyy")
    const hoje = DateTime.now()

    const diffMeses = hoje.diff(nascimento, "months").months;

    const anos = Math.floor(diffMeses / 12);
    const meses = Math.floor(diffMeses % 12);
    

    const resultado = document.getElementById("calculo")
    resultado.classList.remove("opacity-0")
    resultado.textContent = `You are ${anos} years ${meses} months old`
}

botao.addEventListener("click", calcularIdade)

