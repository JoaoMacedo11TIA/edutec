document.addEventListener('DOMContentLoaded', () => {
    const imagens = document.querySelectorAll('body > img');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
  
    imagens.forEach(img => {
      img.addEventListener('click', () => {
        modalImg.src = img.src; // pega a imagem clicada
        modal.classList.add('show'); // mostra a modal
      });
    });
  
    // Fecha modal ao clicar fora da imagem
    modal.addEventListener('click', (e) => {
      if(e.target !== modalImg) {
        modal.classList.remove('show');
      }
    });
  });
  