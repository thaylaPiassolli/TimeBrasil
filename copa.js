function gerarPlaceholder(nome) {
  const nomeFormatado = encodeURIComponent(nome);
  return `https://ui-avatars.com/api/?name=${nomeFormatado}&background=009739&color=ffffff&size=420&font-size=0.5&rounded=true`;
}

const jogadores = [

  // GOLEIROS
  {
    nome: "Alisson",
    posicao: "Goleiro",
    clube: "Liverpool",
    imagem: "https://conteudo.imguol.com.br/c/esporte/c4/2026/03/09/alisson-goleiro-do-liverpool-durante-partida-da-premier-league-contra-o-wolverhampton-1773096303857_v2_3x4.jpg"
  },
  {
    nome: "Ederson",
    posicao: "Goleiro",
    clube: "Fenerbahçe",
    imagem: "https://cdn.oantagonista.com/uploads/2025/07/ederson-Manchester-City-1024x576.jpg"
  }, 
  {
    nome: "Weverton",
    posicao: "Goleiro",
    clube: "Grêmio",
    imagem: "https://lncimg.lance.com.br/cdn-cgi/image/width=950,quality=75,fit=pad,format=webp/uploads/2025/10/IMG_3237-aspect-ratio-512-320.jpg"
  },

  // DEFENSORES
  {
    nome: "Danilo",
    posicao: "Lateral",
    clube: "Flamengo",
    imagem: "https://conteudo.imguol.com.br/c/esporte/de/2024/12/27/danilo-lateral-da-selecao-em-acao-durante-jogo-do-brasil-na-copa-do-mundo-de-2022-1735332738097_v2_450x450.jpg"
  },

  {
    nome: "Wesley",
    posicao: "Lateral",
    clube: "Roma",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPY5X2WN48Tj8-47tfWApcwssrALHNHz8asA&s"
  },

  {
    nome: "Alex Sandro",
    posicao: "Lateral",
    clube: "Flamengo",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTm2jNPt5sInelQKY1O2b4VdoRDhfsKu-ztTA&s"
  },

  {
    nome: "Douglas Santos",
    posicao: "Lateral",
    clube: "Zenit",
    imagem: "https://media.bolavip.com/wp-content/uploads/sites/27/2026/04/25074802/Douglas-Santos-1-740x416.webp"
  },

  {
    nome: "Bremer",
    posicao: "Zagueiro",
    clube: "Juventus",
    imagem: "https://conteudo.imguol.com.br/c/esporte/c8/2022/11/16/bremer-zagueiro-da-selecao-brasileira-1668631578190_v2_3x4.jpg"

  },
  {
    nome: "Gabriel Magalhães",
    posicao: "Zagueiro",
    clube: "Arsenal",
    imagem: "https://brasil.perfil.com/wp-content/uploads/2023/10/gabriel-magalhaes.jpg"
  }, 

  {
    nome: "Ibañez",
    posicao: "Zagueiro",
    clube: "Al-Ahli",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/ibanez-roma.jpg"
  },

  {
    nome: "Léo Pereira",
    posicao: "Zagueiro",
    clube: "Flamengo",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/leo-pereira-flamengo.jpg"
  },

  {
    nome: "Marquinhos",
    posicao: "Zagueiro",
    clube: "PSG",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/marquinhos-psg-2023.jpg"
  },

  // MEIO-CAMPISTAS
  {
    nome: "Bruno Guimarães",
    posicao: "Meio-campo",
    clube: "Newcastle",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/bruno-guimaraes-brazil.jpg"
  },

  {
    nome: "Casemiro",
    posicao: "Meio-campo",
    clube: "Manchester United",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/casemiro-brazil.jpg"
  },

  {
    nome: "Danilo",
    posicao: "Meio-campo",
    clube: "Botafogo",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/danilo-botafogo.jpg"
  },

  {
    nome: "Fabinho",
    posicao: "Meio-campo",
    clube: "Al-Ittihad",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/fabinho-brazil.jpg"
  },

  {
    nome: "Lucas Paquetá",
    posicao: "Meio-campo",
    clube: "Flamengo",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/lucas-paqueta-brazil.jpg"
  },

  // ATACANTES
  {
    nome: "Endrick",
    posicao: "Atacante",
    clube: "Lyon",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/endrick-real-madrid-2024-1722509830-143974.jpg"
  },

  {
    nome: "Gabriel Martinelli",
    posicao: "Atacante",
    clube: "Arsenal",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/gabriel-martinelli-arsenal.jpg"
  },

  {
    nome: "Igor Thiago",
    posicao: "Atacante",
    clube: "Brentford",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/igor-thiago-2024.jpg"
  },

  {
    nome: "Luiz Henrique",
    posicao: "Atacante",
    clube: "Zenit",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/luiz-henrique-botafogo.jpg"
  },

  {
    nome: "Matheus Cunha",
    posicao: "Atacante",
    clube: "Manchester United",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/matheus-cunha-brazil.jpg"
  },

  {
    nome: "Neymar Jr",
    posicao: "Atacante",
    clube: "Santos",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/neymar-brazil-2023-1699877884-122092.jpg"
  },

  {
    nome: "Raphinha",
    posicao: "Atacante",
    clube: "Barcelona",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/raphinha-barcelona.jpg"
  },

  {
    nome: "Rayan",
    posicao: "Atacante",
    clube: "Bournemouth",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/rayan-2025.jpg"
  },

  {
    nome: "Vini Jr",
    posicao: "Atacante",
    clube: "Real Madrid",
    imagem: "https://tmssl.akamaized.net/images/foto/galerie/vinicius-junior-real-madrid-2024-1722509810-143973.jpg"
  }
];

const container = document.getElementById("cards-container");

jogadores.forEach(jogador => {

  const card = document.createElement("div");

  card.classList.add("card");

  const placeholder = gerarPlaceholder(jogador.nome);
  const primaryImage = jogador.imagem || placeholder;

  card.innerHTML = `
    <img src="${primaryImage}" alt="${jogador.nome}" loading="lazy"
      onerror="this.onerror=null; this.src='${placeholder}';">

    <div class="card-content">
      <h3>${jogador.nome}</h3>

      <p><strong>Posição:</strong> ${jogador.posicao}</p>

      <p><strong>Clube:</strong> ${jogador.clube}</p>
    </div>
  `;

  container.appendChild(card);
});