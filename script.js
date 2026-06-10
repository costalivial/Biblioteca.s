// ==========================================
// 1. MÁSCARAS DE INPUT (FORMATADORES AUTOMÁTICOS)
// ==========================================

// Máscara de CPF (000.000.000-00)
const campoCpf = document.getElementById('cad-cpf');
if (campoCpf) {
    campoCpf.addEventListener('input', function(e) {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
        e.target.value = v;
    });
}


// Máscara de Telefone ((00) 00000-0000)
const campoTelefone = document.getElementById('cad-telefone');
if (campoTelefone) {
    campoTelefone.addEventListener('input', function(e) {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/^(\d{2})(\d)/g, "($1) $2");
        v = v.replace(/(\d)(\d{4})$/, "$1-$2");
        e.target.value = v;
    });
}

// Máscara de CEP (00000-000)
const campoCep = document.getElementById('end-cep');
if (campoCep) {
    campoCep.addEventListener('input', function(e) {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/^(\d{5})(\d)/, "$1-$2");
        e.target.value = v;
    });
}

// ==========================================
// 2. PROCESSAMENTO DOS FORMULÁRIOS (SUBMIT)
// ==========================================

// Captura o formulário de login pelo ID
const formlogin = document.getElementById('form-login');

// Escuta o evento de "enviar" (submit) do formulário
formLogin.addEventListener('submit', function(event) {
    // Evita que a página recarregue antes da hora
    event.preventDefault(); 

    // Pega os dados digitados (útil para o futuro)
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    // Aqui você faria a validação. Por enquanto, redireciona direto:
    window.location.href = "livro.html";
});

// Envio do Usuário
const formusuario = document.getElementById('form-usuario');
if (formUsuario) {
    formUsuario.addEventListener('submit', function(e) {
        e.preventDefault();
        const nome = document.getElementById('cad-nome').value;
        const cpf = document.getElementById('cad-cpf').value;
        alert(`Usuário ${nome} (CPF: ${cpf}) cadastrado com sucesso!`);
        this.reset();
    });
}
// --- LÓGICA DA TELA DE LOGIN ---
const formLogin = document.getElementById('form-login');
if (formLogin) {
    formLogin.addEventListener('submit', function(event) {
        event.preventDefault();
        window.location.href = "livro.html";
    });
}

// --- LÓGICA DA TELA DE CADASTRO DE USUÁRIO ---
const formUsuario = document.getElementById('form-usuario');
if (formUsuario) {
    formUsuario.addEventListener('submit', function(event) {
        event.preventDefault();
        window.location.href = 'livro.html';
    });
}

// Envio do Livro
const formLivros = document.getElementById('form-livros');
if (formLivros) {
    formLivros.addEventListener('submit', function(e) {
        e.preventDefault();
        const livro = document.getElementById('livro-nome').value;
        const autor = document.getElementById('livro-autor').value;
        alert(`O livro "${livro}" do autor ${autor} foi cadastrado!`);
        this.reset();
    });
}