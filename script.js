
document.addEventListener("DOMContentLoaded", () => {
    const formReceita = document.getElementById("formReceita");
    const formDespesa = document.getElementById("formDespesa");

    const listaReceitas = document.getElementById("listaReceitas");
    const listaDespesas = document.getElementById("listaDespesas");

    const totalReceitas = document.getElementById("totalReceitas");
    const totalDespesas = document.getElementById("totalDespesas");
    const saldo = document.getElementById("saldo");

    let receitas = JSON.parse(localStorage.getItem("receitas")) || [];
    let despesas = JSON.parse(localStorage.getItem("despesas")) || [];

    function salvarDados() {
        localStorage.setItem("receitas", JSON.stringify(receitas));
        localStorage.setItem("despesas", JSON.stringify(despesas));
    }

    function atualizarTela() {
        listaReceitas.innerHTML = "";
        listaDespesas.innerHTML = "";

        receitas.forEach((receita, index) => {
            const item = document.createElement("li");

            item.textContent =
                `${receita.nome} - R$ ${Number(receita.valor).toFixed(2)}`;

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";

            excluir.addEventListener("click", () => {
                receitas.splice(index, 1);
                salvarDados();
                atualizarTela();
            });

            item.appendChild(excluir);
            listaReceitas.appendChild(item);
        });

        despesas.forEach((despesa, index) => {
            const item = document.createElement("li");

            item.textContent =
                `${despesa.nome} - R$ ${Number(despesa.valor).toFixed(2)}`;

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";

            excluir.addEventListener("click", () => {
                despesas.splice(index, 1);
                salvarDados();
                atualizarTela();
            });

            item.appendChild(excluir);
            listaDespesas.appendChild(item);
        });

        const somaReceitas = receitas.reduce(
            (total, item) => total + Number(item.valor), 0
        );

        const somaDespesas = despesas.reduce(
            (total, item) => total + Number(item.valor), 0
        );

        totalReceitas.textContent = `R$ ${somaReceitas.toFixed(2)}`;
        totalDespesas.textContent = `R$ ${somaDespesas.toFixed(2)}`;
        saldo.textContent = `R$ ${(somaReceitas - somaDespesas).toFixed(2)}`;
    }

    if (formReceita) {
        formReceita.addEventListener("submit", (event) => {
            event.preventDefault();

            const nome = formReceita.querySelector("#nomeReceita").value.trim();
            const valor = Number(
                formReceita.querySelector("#valorReceita").value
            );

            if (!nome || !Number.isFinite(valor) || valor <= 0) {
                alert("Preencha os dados corretamente.");
                return;
            }

            receitas.push({ nome, valor });
            salvarDados();
            formReceita.reset();
            atualizarTela();
        });
    }

    if (formDespesa) {
        formDespesa.addEventListener("submit", (event) => {
            event.preventDefault();

            const nome = formDespesa.querySelector("#nomeDespesa").value.trim();
            const valor = Number(
                formDespesa.querySelector("#valorDespesa").value
            );

            if (!nome || !Number.isFinite(valor) || valor <= 0) {
                alert("Preencha os dados corretamente.");
                return;
            }

            despesas.push({ nome, valor });
            salvarDados();
            formDespesa.reset();
            atualizarTela();
        });
    }

    atualizarTela();
});
