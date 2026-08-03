// ===============================
// Botão de agendamento
// ===============================

function mensagem() {

    alert(
        "✨ Obrigada por escolher o Studio Glamour!\n\nEntre em contato pelo telefone:\n\n📞 (15) 99999-9999\n\nEsperamos você! 💖"
    );

}




// ===============================
// Destacar menu ao passar o mouse
// ===============================

const links = document.querySelectorAll("nav a");

links.forEach(link => {

    link.addEventListener("mouseover", function () {

        this.style.transform = "scale(1.15)";

    });

    link.addEventListener("mouseout", function () {

        this.style.transform = "scale(1)";

    });

});


// ===============================
// Efeito nas imagens
// ===============================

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