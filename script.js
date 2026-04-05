// 1 - Calcular Idade
function ex1() {
    let nascimento = parseInt(prompt("Ano de nascimento:"));
    let atual = parseInt(prompt("Ano atual:"));

    let idade = atual - nascimento;
    let idade2050 = 2050 - nascimento;

    document.getElementById("resultado").innerHTML =
        `Idade atual: ${idade} <br> Idade em 2050: ${idade2050}`;
}

// 2 - Novo Salário
function ex2() {
    let salario = parseFloat(prompt("Salário:"));
    let novo = salario * 1.25;

    document.getElementById("resultado").innerHTML =
        `Novo salário: R$ ${novo.toFixed(2)}`;
}

// 3 - Celsius para Fahrenheit
function ex3() {
    let c = parseFloat(prompt("Temperatura em Celsius:"));
    let f = (c * 1.8) + 32;

    document.getElementById("resultado").innerHTML =
        `Fahrenheit: ${f.toFixed(2)}`;
}

// 4 - Média das Notas
function ex4() {
    let n1 = parseFloat(prompt("Nota 1:"));
    let n2 = parseFloat(prompt("Nota 2:"));
    let n3 = parseFloat(prompt("Nota 3:"));

    let media = (n1 + n2 + n3) / 3;

    document.getElementById("resultado").innerHTML =
        `Média: ${media.toFixed(2)}`;
}

// 5 - Hipotenusa
function ex5() {
    let a = parseFloat(prompt("Cateto 1:"));
    let b = parseFloat(prompt("Cateto 2:"));

    let h = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));

    document.getElementById("resultado").innerHTML =
        `Hipotenusa: ${h.toFixed(2)}`;
}

// 6 - Esfera
function ex6() {
    let r = parseFloat(prompt("Raio:"));

    let c = 2 * Math.PI * r;
    let a = 4 * Math.PI * Math.pow(r, 2);
    let v = (4/3) * Math.PI * Math.pow(r, 3);

    document.getElementById("resultado").innerHTML =
        `Comprimento: ${c.toFixed(2)} <br>
         Área: ${a.toFixed(2)} <br>
         Volume: ${v.toFixed(2)}`;
}