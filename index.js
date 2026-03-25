function calcularNivel(vitorias, derrotas) {
    let saldo = vitorias - derrotas;
    let nivel;

if (saldo <= 10) {
        nivel = "Ferro";
    } else if (saldo <= 20) {
        nivel = "Bronze";
    } else if (saldo <= 50) {
        nivel = "Prata";
    }
    else if (saldo <= 80) {
        nivel = "Ouro";
    }
    else if (saldo <= 90) {
        nivel = "Platina";
    }
    else if (saldo <= 100) {
        nivel = "Esmeralda";
    }
    else if (saldo <= 101) {
        nivel = "Diamante";
    }
    else if (saldo <= 200) {
        nivel = "Mestre";
    }
    else if (saldo <= 500) {
        nivel = "Grão-mestre";
    }
    else if (saldo <= 1000) {
        nivel = "Challenger";
    }
        
        return `Saldo: ${saldo} | Nível: ${nivel}`;
        }

let resultado = calcularNivel (1000, 250);

console.log(resultado);