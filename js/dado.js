let tirarDados = () => {
    let random = Math.ceil(Math.random()*6)
    document.getElementById("ash").innerHTML = `<img src="./imagenes/dados/${random}.jpg"/>`
}

tirarDados()