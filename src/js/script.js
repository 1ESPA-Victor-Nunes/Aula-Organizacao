var exemplo = "Olá Dev-var";
console.log(exemplo);

let exemplo1 = "Olá Dev-let";
console.log(exemplo1);

const exemplo2 = "Olá Dev-const";
console.log(exemplo2);

//Conversões
let numfloat = 123.2456
console.log(parseInt(numfloat));

let numfloat1 = 123456
console.log(numfloat1.toString());

//Operadores lógicos
const a=20;
const b=10;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);

//Operadores lógicos
console.log(a<b);
console.log(a>b && b<5);
console.log(a>b ||b>a);
console.log(a==b || b<= a);

//Operadores de comparação
console.log(a==b);
console.log(a===b);
console.log(a!=b);

//Estruturas condicionais
if (true){
    console.log("verdadeiro")
}
let nome1="fiap"
if(nome1=="fiap"){
    console.log("Nome Certo")
}
else{
    console.log("Nome Errado")
}


let idade =14;
if(idade <15){
    console.log("não pode entrar na balada")
}
else if(idade >14 && idade <=17){
    console.log("Pode entrar na balada")
}
else if(idade >17 && idade <45){
    console.log("Você é adulto não pode entrar")
}
else{
    console.log("Você é idoso, não pode entrar na matine")
}

//Condição Ternário

let valor2 =100;

let resultado = valor2 == 100 ? "Certo":"Errado";
console.log(resultado)

let produto ="notebook";
const desconto =true;

const preco = produto === "notebook" ? desconto ? 100 :200 : produto === "mouse" ? 30 : 100;
console.log(preco)

let valor3= 51

let resultado1 = valor3 > 50 ? "Maior":valor3 < 50?"menor":"igual";
console.log(resultado1)

//SWITCH

let time ="Corinthians";

switch(time){
    case "Corinthians":
        console.log("Melhor Time")
        break;
    case "SaoPaulo":
        console.log("Não considero melhor time")
        break;
    case "Palmeiras":
        console.log("Não possui Mundial")
        break;
    default:
        console.log("Nunhuma das opcoes")
}

//ESTRUTURA DE REPETIÇÃO

//FOR

 for(let i=0;i<=10;i++){
    console.log("o valor de i é:",i)
 }

 //WHILE

 let c=0;
 while(c <10){
    console.log("o valor de c:" ,c)
    c++;
 }

 //DO WHILE
 let z= 0;

 do{
    console.log("do while", z)
    z++;
 }while(z <10)