class Cobra {
    constructor(x, y, width, height, velocidade) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.velocidade = velocidade;

        this.frame = 0;
        this.animacao = 0;

        this.direcao = null;
        this.proximaDirecao = null;

        this.segmentos = [];
        this.tamanhoSegmento = this.width;
    }

    comer() {
        let coluna = Math.floor((this.x + this.width / 2) / tamanhoParede);
        let linha = Math.floor((this.y + this.height / 2) / tamanhoParede);

        if (Mapa[linha][coluna] == 2) {
            Mapa[linha][coluna] = 0;
            pontuacao++;

            this.adicionarSegmento();
        }
    }

    atualizar() {
        this.tentarVirar();
        this.comer();

        let prevX = this.x;
        let prevY = this.y;

        let nx = this.x;
        let ny = this.y;

        switch (this.direcao) {
            case "right": nx += this.velocidade; break;
            case "left": nx -= this.velocidade; break;
            case "up": ny -= this.velocidade; break;
            case "down": ny += this.velocidade; break;
        }

        if (this.podeMover(nx, this.y)) {
            this.x = nx;
        }

        if (this.podeMover(this.x, ny)) {
            this.y = ny;
        }

        this.atualizarSegmentos(prevX, prevY);

        if (this.verificarColisaoCorpo()) {
            this.morrer();
        }
    }

    podeMover(nx, ny) {
        let left = Math.floor(nx / tamanhoParede);
        let right = Math.floor((nx + this.width - 1) / tamanhoParede);
        let top = Math.floor(ny / tamanhoParede);
        let bottom = Math.floor((ny + this.height - 1) / tamanhoParede);

        return !(
            Mapa[top][left] == 1 ||
            Mapa[top][right] == 1 ||
            Mapa[bottom][left] == 1 ||
            Mapa[bottom][right] == 1
        );
    }

    tentarVirar() {
        if (!this.proximaDirecao) return;

        let nx = this.x;
        let ny = this.y;

        switch (this.proximaDirecao) {
            case "right": nx += this.velocidade; break;
            case "left": nx -= this.velocidade; break;
            case "up": ny -= this.velocidade; break;
            case "down": ny += this.velocidade; break;
        }

        if (this.podeMover(nx, ny)) {
            this.direcao = this.proximaDirecao;
            this.proximaDirecao = null;
        }
    }

    adicionarSegmento() {
        let ultimo = this.segmentos.length > 0
            ? this.segmentos[this.segmentos.length - 1]
            : { x: this.x, y: this.y };

        this.segmentos.push({
            x: ultimo.x - this.tamanhoSegmento,
            y: ultimo.y - this.tamanhoSegmento
        });
    }

    verificarColisaoCorpo() {
        for (let i = 30; i < this.segmentos.length; i++) {
            let seg = this.segmentos[i];

            if (
                this.x < seg.x + this.width &&
                this.x + this.width > seg.x &&
                this.y < seg.y + this.height &&
                this.y + this.height > seg.y
            ) {
                return true;
            }
        }
        return false;
    }

    atualizarSegmentos() {
        for (let i = this.segmentos.length - 1; i > 0; i--) {
            this.segmentos[i].x = this.segmentos[i - 1].x;
            this.segmentos[i].y = this.segmentos[i - 1].y;
        }

        if (this.segmentos.length > 0) {
            this.segmentos[0].x = this.x;
            this.segmentos[0].y = this.y;
        }
    }

    desenhar(ctx) {

        // desenha segmentos (cauda)
        ctx.fillStyle = "blue";
        for (let i = 0; i < this.segmentos.length; i++) {
            ctx.fillRect(
                this.segmentos[i].x,
                this.segmentos[i].y,
                this.width,
                this.height
            );
        }

        // animação
        this.animacao++;
        if (this.animacao > 10) {
            this.frame = (this.frame + 1) % 5;
            this.animacao = 0;
        }

        // player principal
        ctx.fillStyle = "black";
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}