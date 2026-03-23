// var nome = "joao"
// let nome = "kaleb" 
// const nome = "bento"

// let nome = "joao"
// nome="guilherme"
// console.log(nome)
// nome = "kaleb"
// nome="samuel"
// console.log(nome)

// var nome = "luiz"


const prompt = require("prompt-sync")();

let PG = prompt("Digite o preço da gasolia : ");

let GC = prompt("Qual a distância (km) média que seu carro faz por litro : ")

let KmV = prompt("Qual a distância da viagem : ")

let calculo = PG *(KmV/GC) ;

console.log("o valor da viagem  será de : " + calculo);