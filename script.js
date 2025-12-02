const API_URL = 'http://localhost:3000/alunos'; 

const alunosList = document.getElementById("alunos-list");
const form = document.getElementById("aluno-form");
const nomeInput = document.getElementById("nome");
const idadeInput = document.getElementById("idade");
const cursoInput = document.getElementById("curso");

const submitButton = form.querySelector("button[type='submit']");
let idEmEdicao = null;


form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const dadosAluno = {
        nome: nomeInput.value,
        idade: parseInt(idadeInput.value),
        curso: cursoInput.value,
    }

    if (idEmEdicao) {
        
        await fetch(`${API_URL}/${idEmEdicao}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dadosAluno),
        });
        
        alert("Aluno atualizado com sucesso!");
        idEmEdicao = null;
        submitButton.textContent = "Adicionar";

    } else { 
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dadosAluno),
        });
        alert("Aluno criado com sucesso!");
    }
 
    nomeInput.value = "";
    idadeInput.value = "";
    cursoInput.value = "";
    carregarAlunos();
});

async function carregarAlunos() {
    const res = await fetch(API_URL);
    const alunos = await res.json();

    alunosList.innerHTML = "";

    alunos.forEach(aluno => {
        const li = document.createElement("li");
        li.innerHTML = `
        <span>${aluno.nome} (${aluno.idade} anos) <br><span class='curso'>${aluno.curso}</span></span>
        <div class="actions">
            <button class="editar" onclick="atualizarAluno('${aluno._id}')">Editar</button>
            <button class="excluir" onclick="deletarAluno('${aluno._id}')">Excluir</button>
        </div>
        `;
        alunosList.appendChild(li);
    });
}

async function deletarAluno(id) {
    let text = "Deseja realmente apagar o registro?";

    if (confirm(text) == true) {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        carregarAlunos();
    }
}

async function atualizarAluno(id) {
    const res = await fetch(`${API_URL}/${id}`); 
    const aluno = await res.json();
    nomeInput.value = aluno.nome;
    idadeInput.value = aluno.idade;
    cursoInput.value = aluno.curso;

    idEmEdicao = id;
    submitButton.textContent = "Atualizar";
    window.scrollTo(0, 0);
}

carregarAlunos();