document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const usuarioInput = document.getElementById('usuario');
    const senhaInput = document.getElementById('senha');
    const togglePassword = document.getElementById('toggle-password');

    // Função para mostrar/ocultar senha (sem alterações)
    togglePassword.addEventListener('click', () => {
        const type = senhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
        senhaInput.setAttribute('type', type);
        togglePassword.classList.toggle('fa-eye');
        togglePassword.classList.toggle('fa-eye-slash');
    });

    // Função para exibir mensagens de toast (sem alterações)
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

    // Lógica do formulário de login ATUALIZADA
    loginForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const usuario = usuarioInput.value.trim();
        const senha = senhaInput.value.trim();

        if (usuario === '' || senha === '') {
            showToast('Por favor, preencha todos os campos.', 'error');
            return;
        }

        // --- LÓGICA DE AUTENTICAÇÃO ATUALIZADA ---
        // 1. Buscar a lista de usuários cadastrados no localStorage
        const usuariosCadastrados = JSON.parse(localStorage.getItem('usuarios')) || [];

        // 2. Procurar por um usuário que corresponda ao nome de usuário E à senha digitados
        const usuarioEncontrado = usuariosCadastrados.find(user => user.nome === usuario && user.senha === senha);

        // 3. Verificar se o usuário foi encontrado
        if (usuarioEncontrado) {
            // Se o usuário foi encontrado, o login é bem-sucedido
            showToast('Login bem-sucedido! Redirecionando...', 'success');
            
            // Salva o usuário logado no localStorage para usar na página principal
            localStorage.setItem('usuarioLogado', JSON.stringify(usuarioEncontrado));

            // Redireciona para a página principal (dashboard.html)
            setTimeout(() => {
                window.location.href = 'dashboard.html'; // Agora vamos redirecionar de verdade!
            }, 1500);

        } else {
            // Se nenhum usuário correspondente foi encontrado
            showToast('Usuário ou senha incorretos.', 'error');
        }
    });

    // Link para a página de cadastro (sem alterações)
    const signupLink = document.querySelector('.signup-link a');
    signupLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'cadastro.html';
    });
});
