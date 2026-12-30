document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
    const botao = document.querySelector(".menu-hamburguer");
    const menu = document.getElementById("menu-items");
    const links = menu.querySelectorAll("a");
    const header = document.querySelector("header");

    // Menu móvel
    function definirMenu(aberto) {
        menu.classList.toggle("active", aberto);
        botao.classList.toggle("open", aberto);
        botao.setAttribute("aria-expanded", String(aberto));
        botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    }
    botao.addEventListener("click", function () {
        definirMenu(!menu.classList.contains("active"));
    });
    links.forEach(function (link) {
        link.addEventListener("click", function () { definirMenu(false); });
    });
    document.addEventListener("click", function (e) {
        if (!menu.contains(e.target) && !botao.contains(e.target)) definirMenu(false);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && menu.classList.contains("active")) {
            definirMenu(false);
            botao.focus();
        }
    });

    // Formulário -> WhatsApp
    const form = document.getElementById("contactForm");
    const status = document.getElementById("form-status");
    const campos = [form.elements.name, form.elements.email, form.elements.message];

    campos.forEach(function (campo) {
        campo.addEventListener("input", function () {
            campo.classList.remove("error");
            campo.removeAttribute("aria-invalid");
            status.textContent = "";
        });
    });

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const invalidos = campos.filter(function (campo) {
            const valor = campo.value.trim();
            const ok = campo.type === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor) : valor !== "";
            campo.classList.toggle("error", !ok);
            campo.setAttribute("aria-invalid", String(!ok));
            return !ok;
        });
        if (invalidos.length) {
            status.textContent = "Preencha os campos destacados. Confira também o formato do e-mail.";
            invalidos[0].focus();
            return;
        }
        const texto = "Nova mensagem pelo portfólio:\n\nNome: " + campos[0].value.trim() +
            "\nE-mail: " + campos[1].value.trim() +
            "\nMensagem: " + campos[2].value.trim();
        // O formulário não é limpo: se o navegador bloquear a aba, nada se perde
        window.open("https://wa.me/5554996305968?text=" + encodeURIComponent(texto), "_blank", "noopener");
    });

    // Cabeçalho e ano
    window.addEventListener("scroll", function () {
        header.classList.toggle("scrolled", window.scrollY > 50);
    }, { passive: true });
    document.getElementById("ano").textContent = new Date().getFullYear();

    // Animação e seção ativa (threshold 0: seções altas também aparecem no celular)
    const secoes = document.querySelectorAll("main section");
    const revelar = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (item) {
            if (item.isIntersecting) item.target.classList.add("visible");
        });
    }, { threshold: 0 });
    const ativar = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (item) {
            if (!item.isIntersecting) return;
            links.forEach(function (link) {
                link.classList.toggle("ativo", link.getAttribute("href") === "#" + item.target.id);
            });
        });
    }, { rootMargin: "-40% 0px -50% 0px" });
    secoes.forEach(function (secao) {
        revelar.observe(secao);
        ativar.observe(secao);
    });
});
