console.log("Desafio Classificador de nível de Herói");

let herois = [

["Clérigo da Guerra" , 900],
["Paladino Caído" , 1200],
["Guerreiro Berserker" , 3500],
["Arqueiro Noturno" , 6600],
["Ladrão de Relíquias" , 7700],
["Cavaleiro Negro" ,  8800],
["Mago Vermelho" , 9900],
["Druida Estelar" , 10500]
];

for (let i = 0; i < herois.length; i++) {
    let nome = herois[i][0];
    let XP = herois[i][1];

if (XP >= 10001 ) {
    console.log("O Herói de nome " + nome + " está no nível de Radiante"); 
} 
else if (XP >= 9001 && XP <= 10000) {
    console.log("O Herói de nome " + nome + " está no nível de Imortal");
}   
else if (XP >= 8001 && XP <= 9000) {
    console.log("O Herói de nome " + nome + " está no nível de Ascendente");
}
else if (XP >= 7001 && XP <= 8000) {
    console.log("O Herói de nome " + nome + " está no nível de Platina");
}
else if (XP >= 5001 && XP <= 7000) {
    console.log("O Herói de nome " + nome + " está no nível de Ouro");
}

else if (XP >= 2001 && XP <= 5000) {
    console.log("O Herói de nome " + nome + " está no nível de Prata");
}
else if (XP >= 1001 && XP <= 2000) {
    console.log("O Herói de nome " + nome + " está no nível de Bronze");
}
else if (XP >= 1000) {
    console.log("O Herói de nome " + nome + " está no nível de Ferro");
}


}