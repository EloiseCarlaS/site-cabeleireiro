
function mensagem() {

    alert(
        "✨ Obrigada por escolher o Studio Glamour!\n\nEntre em contato pelo telefone:\n\n📞 (15) 99999-9999\n\nEsperamos você! 💖"
    );

}



function atualizarRelogio() {

    const agora = new Date();

    let horas = agora.getHours();
    let minutos = agora.getMinutes();
    let segundos = agora.getSeconds();

    if (horas < 10) horas = "0" + horas;
    if (minutos < 10) minutos = "0" + minutos;
    if (segundos < 10) segundos = "0" + segundos;

    document.getElementById("relogio").innerHTML =
        "🕒 Horário: " + horas + ":" + minutos + ":" + segundos;

}

setInterval(atualizarRelogio, 1000);

atualizarRelogio();




let visitantes = Math.floor(Math.random() * 5000) + 15000;

document.getElementById("contador").innerHTML =
    "💖 Visitante nº " + visitantes;




setTimeout(function () {

    alert("🌸 Seja bem-vinda ao Studio Glamour!\n\nConheça nossos serviços de cabelos, unhas e maquiagem! 💖");

}, 800);



const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("mouseover", function () {

        this.style.transform = "scale(1.15)";

    });

    link.addEventListener("mouseout", function () {

        this.style.transform = "scale(1)";

    });

});



const imagens = document.querySelectorAll(".card img");

imagens.forEach(img => {

    img.addEventListener("mouseover", function () {

        this.style.transform = "scale(1.08)";
        this.style.transition = ".3s";

    });

    img.addEventListener("mouseout", function () {

        this.style.transform = "scale(1)";

    });

});