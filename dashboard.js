document.addEventListener('DOMContentLoaded', () => {
    // 1. PROTEGER A PÁGINA E OBTER DADOS DO USUÁRIO
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (!usuarioLogado) {
        // Se não houver usuário logado, bloqueia o acesso e redireciona para o login
        alert('Acesso negado. Por favor, faça login.');
        window.location.href = 'index.html';
        return; // Interrompe a execução do restante do script
    }

    // 2. PERSONALIZAR A PÁGINA COM OS DADOS DO USUÁRIO
    const nomeUsuario = usuarioLogado.nome;
    const iniciais = nomeUsuario.charAt(0).toUpperCase(); // Pega a primeira letra para o avatar

    // Atualiza os elementos na página com os dados do usuário
    document.getElementById('header-user-name').textContent = nomeUsuario;
    document.getElementById('sidebar-user-name').textContent = nomeUsuario;
    document.querySelector('.profile-avatar-large').textContent = iniciais;

    // 3. FUNCIONALIDADE DE LOGOUT
    const logoutButton = document.getElementById('logout-button');
    logoutButton.addEventListener('click', () => {
        // Remove os dados do usuário do localStorage
        localStorage.removeItem('usuarioLogado');
        
        // Opcional: Mostrar uma mensagem de despedida
        alert('Você foi desconectado com sucesso.');

        // Redireciona para a página de login
        window.location.href = 'index.html';
    });

});
