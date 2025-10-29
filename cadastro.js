document.addEventListener('DOMContentLoaded', () => {
    const cadastroForm = document.getElementById('cadastro-form');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const confirmarSenhaInput = document.getElementById('confirmar-senha');
    
    const toggleSenha = document.getElementById('toggle-senha');
    const toggleConfirmarSenha = document.getElementById('toggle-confirmar-senha');

    // Função para mostrar/ocultar senha
    function setupTogglePassword(toggleElement, inputElement) {
        toggleElement.addEventListener('click', () => {
            const type = inputElement.getAttribute('type') === 'password' ? 'text' : 'password';
            inputElement.setAttribute('type', type);
            toggleElement.classList.toggle('fa-eye');
            toggleElement.classList.toggle('fa-eye-slash');
        });
    }

    setupTogglePassword(toggleSenha, senhaInput);
    setupTogglePassword(toggleConfirmarSenha, confirmarSenhaInput);

    // Função para exibir mensagens de toast (idêntica à do login.js)
    function showToast(message, type = 'error') {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        toastContainer.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 100);

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // Lógica do formulário de cadastro
    cadastroForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const senha = senhaInput.value.trim();
        const confirmarSenha = confirmarSenhaInput.value.trim();

        // 1. Validação dos campos
        if (!nome || !email || !senha || !confirmarSenha) {
            showToast('Por favor, preencha todos os campos.', 'error');
            return;
        }

        if (senha !== confirmarSenha) {
            showToast('As senhas não coincidem.', 'error');
            return;
        }

        if (senha.length < 6) {
            showToast('A senha deve ter no mínimo 6 caracteres.', 'error');
            return;
        }

        // 2. Salvar no localStorage
        // Buscamos a lista de usuários existentes ou criamos uma nova
        const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

        // Verificamos se o nome de usuário ou e-mail já existem
        const usuarioExistente = usuarios.find(user => user.nome === nome || user.email === email);
        if (usuarioExistente) {
            showToast('Nome de usuário ou e-mail já cadastrado.', 'error');
            return;
        }

        // Adicionamos o novo usuário
        usuarios.push({ nome, email, senha });

        // Salvamos a lista atualizada de volta no localStorage
        localStorage.setItem('usuarios', JSON.stringify(usuarios));

        // 3. Feedback e redirecionamento
        showToast('Cadastro realizado com sucesso!', 'success');

        setTimeout(() => {
            window.location.href = 'index.html'; // Redireciona para a página de login
        }, 2000);
    });
});
