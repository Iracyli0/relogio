const ponteiroSegundos = document.getElementById('ponteiroSegundos')
const ponteiroMinutos = document.getElementById('ponteiroMinutos')
const ponteiroHoras = document.getElementById('ponteiroHoras')
var segundosFalsos = 0

ponteiroSegundos.style.rotate = `10deg`
var now = new Date()
var horas,minutos,segundos

function atualizei(){
    now = new Date()
    horas = now.getHours()
    minutos = now.getMinutes()
    segundos = now.getSeconds()
    
    // if (segundosFalsos == 60) {
    //     segundosFalsos = 0
    // }
    // segundos = segundosFalsos
    // segundosFalsos++

    console.log(horas,'/',minutos,'/',segundos)
    ponteiroSegundos.style.rotate = `${parseInt(segundos*6)}deg`
    ponteiroMinutos.style.rotate = `${parseInt(minutos*6)}deg`
    ponteiroHoras.style.rotate = `${parseInt(horas*30)}deg`
}

function gameLoop() {
    
    atualizei()
    setTimeout(() => {
        gameLoop()
    }, 100);
}
gameLoop()

