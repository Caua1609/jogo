var altura = 0
var largura = 0
var vidas = 1
var tempo = 15
var url = window.location.href;
var nivel = url.split('?')[1];


function ajustaTamanhoPalcoJogo() {
    altura = window.innerHeight
    largura = window.innerWidth
}

ajustaTamanhoPalcoJogo()


function posicaoRandomica() {
 
    if (document.getElementById('caveira')) {
        document.getElementById('caveira').remove()

    
        if (vidas > 3) {
            window.location.href = 'gameover.html'
        } else {
            document.getElementById('v' + vidas).src = "img/apagada.png"
            vidas++
        }
    }

    
    var posX = Math.floor(Math.random() * largura) - 90
    var posY = Math.floor(Math.random() * altura) - 90

    posX = posX < 0 ? 0 : posX
    posY = posY < 0 ? 0 : posY

    
    var mosquito = document.createElement('img')
    mosquito.src = 'img/caveira.png'
    mosquito.className = tamanhoAleatorio() + ' ' + ladoAleatorio()
    mosquito.style.left = posX + 'px'
    mosquito.style.top = posY + 'px'
    mosquito.style.position = 'absolute'
    mosquito.id = 'caveira'
    mosquito.onclick = function () {
        this.remove()
    }

    document.body.appendChild(mosquito)
}


function tamanhoAleatorio() {
    var classe = Math.floor(Math.random() * 3)

    if (classe == 0) {
        return 'caveira1'
    } else if (classe == 1) {
        return 'caveira2'
    } else {
        return 'caveira3'
    }
}


function ladoAleatorio() {
    var classe = Math.floor(Math.random() * 2)

    if (classe == 0) {
        return 'ladoA'
    } else {
        return 'ladoB'
    }
}


var cronometro = setInterval(function () {
    tempo--

    if (tempo < 0) {
        clearInterval(cronometro)
        clearInterval(criaMosquito)
        window.location.href = 'vitoria.html'
    } else {
        document.getElementById('cronometro').innerHTML = tempo
    }
}, 1000)


var criaMosquito = setInterval(function () {
    posicaoRandomica()
}, 1500)


