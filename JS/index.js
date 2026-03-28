document.addEventListener('DOMContentLoaded', () => {
    const perfilLinks = document.querySelectorAll('.perfil-lista a');

    perfilLinks.forEach(link => {
        link.addEventListener('click', event => {
            const target = event.currentTarget;
            const nome = target.dataset.name || 'Seu nome';
            const imagem = target.dataset.img || 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png';

            localStorage.setItem('perfilAtivoNome', nome);
            localStorage.setItem('perfilAtivoImagem', imagem);
        });
    });
});