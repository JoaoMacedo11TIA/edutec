document.addEventListener('DOMContentLoaded', () => {
    const imagens = document.querySelectorAll('body > img');
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
  
    imagens.forEach(img => {
      img.addEventListener('click', () => {
        modalImg.src = img.src;
        modal.classList.add('show');
      });
    });
  
    
    modal.addEventListener('click', (e) => {
      if(e.target !== modalImg) {
        modal.classList.remove('show');
      }
    });
  });
  