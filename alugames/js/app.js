function alterarStatus(id) {
    let games = document.getElementById(`game-${id}`);
    let imagem = games.querySelector('.dashboard__item__img');
    let botao = games.querySelector('.dashboard__item__button');
    
  if(botao.classList.contains('dashboard__item__button--return')) {
   if(confirm("Você tem certeza que deseja Devolver este game?")) {
      alert("Game devolvido com sucesso!");
     botao.classList.remove('dashboard__item__button--return');
     botao.textContent ='Alugar';
     imagem.classList.remove('dashboard__item__img--rented')
   } else {
      alert("Devolução cancelada.");
    }
     
  } else {
     botao.classList.add('dashboard__item__button--return');
     botao.textContent ='Devolver';
     imagem.classList.add('dashboard__item__img--rented');
  }
}
function gamesAlugados(){
   if (botao.classList.contains('dashboard__item__button--return')) {

   }
}
