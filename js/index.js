function adicionar() {
    const input = document.getElementById("tarefa");
    const tabela = document.getElementById("tabela");

    if (input.value.trim() === "") {
        alert("Digite um valor válido!");
        return;
    }

    const tr = document.createElement("tr");

    const tdTarefa = document.createElement("td");
    tdTarefa.innerText = input.value;

    const tdAcao = document.createElement("td");

    const btn = document.createElement("button");

    btn.innerText = "Remover";
    btn.className = "btn-remover";
    

    btn.onclick = function () {
        tr.remove();
    };
    

    tdAcao.appendChild(btn);

    tr.appendChild(tdTarefa);
    tr.appendChild(tdAcao);

    tabela.appendChild(tr);

    input.value = "";
    input.focus();
}

