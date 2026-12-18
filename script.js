const form = document.querySelector("#form");
const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const assunto = document.querySelector("#assunto");
const campoOutro = document.querySelector("#campoOutro");
const outro = document.querySelector("#outro");
const mensagem = document.querySelector("#mensagem");
const telefone = document.querySelector("#telefone");
const autorizo = document.querySelector("#autorizo");
const erro = document.querySelector("#erro");
const sucesso = document.querySelector("#sucesso");

assunto.addEventListener("change", () => {

    if (assunto.value === "outro") {
        campoOutro.style.display = "block";
        outro.required = true;
    } else {
        campoOutro.style.display = "none";
        outro.required = false;
        outro.value = "";
        outro.classList.remove("erro");
    }

});

form.addEventListener("submit", (evento) => {

    evento.preventDefault();

    let valido = true;
    erro.textContent = "";
    sucesso.textContent = "";

    nome.classList.remove("erro");
    email.classList.remove("erro");
    assunto.classList.remove("erro");
    outro.classList.remove("erro");
    mensagem.classList.remove("erro");
    telefone.classList.remove("erro");
    autorizo.classList.remove("erro");

    if (nome.value.trim().length < 3) {
        nome.classList.add("erro");
        erro.textContent += "Nome inválido. ";
        valido = false;
    }

    if (!email.checkValidity() || email.value === "") {
        email.classList.add("erro");
        erro.textContent += "E-mail inválido. ";
        valido = false;
    }

    if (assunto.value === "") {
        assunto.classList.add("erro");
        erro.textContent += "Selecione um assunto. ";
        valido = false;
    }

    if (assunto.value === "outro" && outro.value.trim() === "") {
        outro.classList.add("erro");
        erro.textContent += "Informe qual é o assunto. ";
        valido = false;
    }

    if (mensagem.value.trim().length < 10 || mensagem.value.trim().length > 300) {
        mensagem.classList.add("erro");
        erro.textContent += "A mensagem deve ter entre 10 e 300 caracteres. ";
        valido = false;
    }

    if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(telefone.value)) {
        telefone.classList.add("erro");
        erro.textContent += "Telefone inválido. ";
        valido = false;
    }

    if (!autorizo.checked) {
        autorizo.classList.add("erro");
        erro.textContent += "Autorize o contato. ";
        valido = false;
    }

    if (valido) {
        sucesso.textContent = "Formulário enviado com sucesso!";
        form.reset();
        campoOutro.style.display = "none";
    }

});
