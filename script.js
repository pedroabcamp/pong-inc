const canvas = document.getElementById("canvas")
const container = canvas.getContext("2d")
container.fillStyle = "#58afdd"

const jogador1 = {
    px: 100,
    py: 720/2-(90/2),
    tx: 16,
    ty: 90,
}

const jogador2 = {
    px: 1180,
    py: 720/2-(90/2),
    tx: 16,
    ty: 90,
}

const boladepapel = {
    px: 1280/2-(20/2),
    py: 720/2-(20/2),
    tx: 20,
    ty: 20,
    dir: -6,
}

container.font = "40px Arial"

function draw() {
    container.fillRect(jogador1.px, jogador1.py, jogador1.tx, jogador1.ty)
    container.fillRect(jogador2.px, jogador2.py, jogador2.tx, jogador2.ty)
    container.fillRect(boladepapel.px, boladepapel.py, boladepapel.tx, boladepapel.ty)
    container.fillText("Score: x", 50, 50)
}

function moveBall() {
    boladepapel.px += boladepapel.dir
    if(boladepapel.px >= jogador2.px-jogador2.tx) {
        boladepapel.dir *= -1
    } 

    if(boladepapel.px <= jogador1.px+jogador1.tx) {
        boladepapel.dir *= -1
    } 
}

function main() {
    container.clearRect(0, 0, 1280, 720)
    draw()
    moveBall()
}
setInterval(main, 20)