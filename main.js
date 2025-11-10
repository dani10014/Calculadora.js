const numeros = document.querySelectorAll('.botao');
let operador = document.querySelectorAll('#seleção-de-divisor');
const containerDeNumeros = document.querySelector(".bloco-numeros");
const inputTela = document.getElementById('input-tela');
const botaoExcluir = document.querySelector(".excluir");
const botaoAdicao = document.querySelector(".Botao-adicao");
const botaoDivisao = document.querySelector(".Botao-divisao");
const botaoMultiplicacao = document.querySelector(".Botao-vezes");
const botaoMenos = document.querySelector(".Botao-subtracao");
const botaoSomar = document.querySelector(".somar");


let primeiroNumero = 0;
let segundoNumero = 0;


inputTela.value = "";
operadorSelect = ""

alert("Bem-vindo(a) a calculadora!");
alert("Digite o primeiro numero e aperte (=).Depois digite o operador desejado e apos isso digite o segundo numero e aperte (=)")

containerDeNumeros.addEventListener('click', function (event) {
        const elementoClicado = event.target;

if(Array.from(numeros).includes(elementoClicado)){
        const digito = elementoClicado.textContent.trim();
        inputTela.value += digito;
}
});

botaoAdicao.addEventListener("click", function(event){
        primeiroNumero = parseFloat(inputTela.value);
        inputTela.value = "";
        operadorSelect = "+"
});
botaoDivisao.addEventListener("click", function(event){
        primeiroNumero = parseFloat(inputTela.value);
        inputTela.value = "";
        operadorSelect = "÷"
})
botaoMenos.addEventListener("click", function(event){
        primeiroNumero = parseFloat(inputTela.value);
        inputTela.value = "";
        operadorSelect = "-"
})
botaoMultiplicacao.addEventListener("click", function(event){
        primeiroNumero = parseFloat(inputTela.value);
        inputTela.value = "";
        operadorSelect = "x"
})



botaoSomar.addEventListener('click', function(event){
    segundoNumero = parseFloat(inputTela.value);
    let resultado = 0;

    if (isNaN(segundoNumero)) {
        segundoNumero = 0; 
    }

    if(operadorSelect === "+"){
        resultado = primeiroNumero + segundoNumero;
    } else if(operadorSelect === "-"){
        resultado = primeiroNumero - segundoNumero;
    } else if(operadorSelect === "x"){
        resultado = primeiroNumero * segundoNumero;
    } else if(operadorSelect === "÷"){
        if (segundoNumero === 0) {
            inputTela.value = "Erro";
            primeiroNumero = 0;
            segundoNumero = 0;
            operadorSelect = "";
            return; 
        }
        resultado = primeiroNumero / segundoNumero;
    } else {
       
        resultado = segundoNumero;
    }
    
    inputTela.value = resultado;

    primeiroNumero = resultado; 
    
    operadorSelect = ""; 
});

botaoExcluir.addEventListener('click', function (event) {

        inputTela.value = inputTela.value.slice(0, -1);
});