// ========== MENU HAMBÚRGUER ==========
document.addEventListener("DOMContentLoaded", function () {
    const menuHamburguer = document.querySelector(".menu-hamburguer");
    const menuItems = document.querySelector("#menu-items");

    if (!menuHamburguer || !menuItems) {
        console.warn("Menu hambúrguer: elementos não encontrados no DOM.");
        return;
    }

    menuHamburguer.addEventListener("click", function () {
        const aberto = menuItems.classList.toggle("active");
        menuHamburguer.classList.toggle("open", aberto);
        menuHamburguer.setAttribute("aria-expanded", aberto ? "true" : "false");
        menuHamburguer.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    // Fecha ao clicar em um link do menu
    menuItems.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuItems.classList.remove("active");
            menuHamburguer.classList.remove("open");
            menuHamburguer.setAttribute("aria-expanded", "false");
            menuHamburguer.setAttribute("aria-label", "Abrir menu");
        });
    });

    // Fecha ao clicar fora do menu (mobile)
    document.addEventListener("click", function (e) {
        if (window.innerWidth > 768) return;
        if (!menuItems.contains(e.target) && !menuHamburguer.contains(e.target)) {
            menuItems.classList.remove("active");
            menuHamburguer.classList.remove("open");
            menuHamburguer.setAttribute("aria-expanded", "false");
        }
    });
});

// ========== VALIDAÇÃO + WHATSAPP ==========
function enviarMensagemWhatsApp() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    [name, email, message].forEach(function (campo) {
        campo.classList.remove("error");
    });

    let isValid = true;
    let primeiroInvalido = null;

    if (!name.value.trim()) {
        name.classList.add("error");
        isValid = false;
        primeiroInvalido = primeiroInvalido || name;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
        email.classList.add("error");
        isValid = false;
        primeiroInvalido = primeiroInvalido || email;
    }

    if (!message.value.trim()) {
        message.classList.add("error");
        isValid = false;
        primeiroInvalido = primeiroInvalido || message;
    }

    if (!isValid) {
        if (primeiroInvalido) primeiroInvalido.focus();
        alert("Por favor, preencha todos os campos corretamente antes de enviar.");
        return;
    }

    const mensagemFinal =
        "Você recebeu uma nova mensagem de contato:\n\n" +
        "Nome: " + name.value.trim() + "\n" +
        "E-mail: " + email.value.trim() + "\n" +
        "Mensagem: " + message.value.trim();

    const mensagemCodificada = encodeURIComponent(mensagemFinal);
    const whatsappNumber = "5554996305968";
    const whatsappLink = "https://wa.me/" + whatsappNumber + "?text=" + mensagemCodificada;

    window.open(whatsappLink, "_blank");
    document.getElementById("contactForm").reset();
}

// ========== LIMPA ERRO AO DIGITAR ==========
document.addEventListener("DOMContentLoaded", function () {
    ["name", "email", "message"].forEach(function (id) {
        const campo = document.getElementById(id);
        if (campo) {
            campo.addEventListener("input", function () {
                campo.classList.remove("error");
            });
        }
    });
});

// ========== HEADER AO ROLAR ==========
window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 50);
}, { passive: true });

// ========== ANIMAÇÃO DAS SEÇÕES ==========
document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.classList.add("js");

    const sections = document.querySelectorAll("section");
    const home = document.getElementById("home");
    if (home) home.classList.add("visible");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.12 });

    sections.forEach(function (section) {
        if (section.id !== "home") observer.observe(section);
    });
});

// ========== DESTACA SEÇÃO ATIVA NO MENU ==========
document.addEventListener("DOMContentLoaded", function () {
    const links = document.querySelectorAll("#menu-items a");
    const secoes = Array.from(links)
        .map(function (link) { return document.querySelector(link.getAttribute("href")); })
        .filter(Boolean);

    if (!secoes.length) return;

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                links.forEach(function (link) {
                    link.classList.toggle(
                        "ativo",
                        link.getAttribute("href") === "#" + entry.target.id
                    );
                });
            }
        });
    }, { rootMargin: "-40% 0px -50% 0px" });

    secoes.forEach(function (secao) { observer.observe(secao); });
});
