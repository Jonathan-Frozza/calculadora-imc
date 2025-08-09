function calcularImc()
{
     
    //entrada
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;

    //validação
    if (peso === "" || altura === "") {
        alert("Preencha todos os campos.");
        return;
    }
    //processamento
    let imc = Number(peso) / (Number(altura) * Number(altura));
    

    //saída
    document.getElementById("resultado").textContent = "Seu IMC e " + imc.toFixed(2);

    if (imc < 18.5) {
        document.getElementById("classificacao").textContent = " - Abaixo do peso";
    }

    else if (imc >= 18.5 && imc < 24.9) {
        document.getElementById("classificacao").textContent = " - Peso normal";
    }
    
    else if (imc >= 25 && imc < 29.9) {
        document.getElementById("classificacao").textContent = " - Sobrepeso";
    }
    
    else if (imc >= 30 && imc < 34.9) {
        document.getElementById("classificacao").textContent = " - Obesidade grau I";
    }
    
    else if (imc >= 35 && imc < 39.9) {
        document.getElementById("classificacao").textContent = " - Obesidade grau II";
    }
    
    else {
        document.getElementById("classificacao").textContent = "Obesidade grau III";
    }
}
