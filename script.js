var listaDeJogos=[
    {nome: 'Free Fire', foto: './imgs/free-fire.webp' , descricao: 'E um battle royale, com partidas rápidas e muita adrenalina. Escolha sua estratégia e sobreviva até o fim!'},
    {nome: 'Call of Duty', foto: './imgs/callofduty.jpg' , descricao: 'Entre no campo de batalha com gráficos realistas, modos multiplayer intensos e ação sem limites.'},
    {nome: 'E-football', foto: './imgs/e-football.jpg' , descricao: 'Viva a emoção do futebol digital com jogabilidade aprimorada e ligas oficiais licenciadas. Domine o campo!'},
]
var main = document.getElementById('main')

listaDeJogos.forEach(jogo => {
   var div = document.createElement('div')
   div.className = 'box-game'
   
    div.innerHTML=`
        <img src="${jogo.foto}" alt="">
        <h2>${jogo.nome}</h2>
        <p>${jogo.descricao}</p>
        <button>Jogue Agora</button>
    
    `

    main.appendChild(div)

});