const canvas = document.getElementById('canva');
const ctx = canvas.getContext('2d');

const jogador = new Cobra(30, 30, 20, 20, 1);
const tamanhoParede = 20;

let pontuacao = 0;

const Mapa = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];


function desenharPontos() {
    for (let linha = 0; linha < Mapa.length; linha++) {
        for (let coluna = 0; coluna < Mapa[linha].length; coluna++) {
            if (Mapa[linha][coluna] == 2) {
                ctx.fillStyle = "red";
                ctx.beginPath();
                ctx.arc(
                    coluna * tamanhoParede + tamanhoParede / 2,
                    linha * tamanhoParede + tamanhoParede / 2,
                    5,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            }
        }
    }
}


function gerarPontoAleatorio() {
    let tentativas = 0;

    while (tentativas < 50) { // evita loop infinito
        let linha = Math.floor(Math.random() * Mapa.length);
        let coluna = Math.floor(Math.random() * Mapa[0].length);

        if (Mapa[linha][coluna] === 0) {
            Mapa[linha][coluna] = 2;
            return; // criou e saiu
        }

        tentativas++;
    }
}

function desenharMapa() {
    for (let linha = 0; linha < Mapa.length; linha++) {
        for (let coluna = 0; coluna < Mapa[linha].length; coluna++) {

            let parede = Mapa[linha][coluna];

            if (parede == 1) {

                ctx.strokeStyle = "black";
                ctx.lineWidth = 1; // Grossura borda parede 
                ctx.strokeRect(
                    coluna * tamanhoParede,
                    linha * tamanhoParede,
                    tamanhoParede,
                    tamanhoParede
                );
            }

        }
    }

}


function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    desenharMapa();
    desenharPontos();

    jogador.atualizar();
    jogador.desenhar(ctx);


    requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", (e) => {
    if (e.key == "ArrowRight" || e.key == "d") jogador.proximaDirecao = "right";
    if (e.key == "ArrowLeft" || e.key == "a") jogador.proximaDirecao = "left";
    if (e.key == "ArrowUp" || e.key == "w") jogador.proximaDirecao = "up";
    if (e.key == "ArrowDown" || e.key == "s") jogador.proximaDirecao = "down";
});


setInterval(() => {
    gerarPontoAleatorio();
}, 200);

gameLoop();