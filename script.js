// Em Busca da Cidade Perdida - script.js
// Cada passo é um objeto dentro do objeto "passos"

const passos = {
  'passo-0': {
    titulo: 'A Biblioteca',
    imagem: 'biblioteca',
    texto: 'Um dia, enquanto procurava um livro antigo na biblioteca da escola, você encontrou algo que não deveria estar ali.\n\nEntre livros cobertos de poeira, havia uma pequena caixa de madeira escondida atrás de uma estante.\n\nDentro dela estava uma carta antiga.\n\nO papel estava amarelado e possuía um mapa desenhado à mão. No canto inferior havia uma frase:\n\n\'A cidade perdida existe. E eu estive perto de encontrá-la.\'',
    escolhas: [
      { texto: 'Examinar o mapa com cuidado', proximo: 'passo-1' },
      { texto: 'Ler a carta primeiro', proximo: 'passo-0b' }
    ]
  },

  'passo-0b': {
    titulo: 'A Carta',
    imagem: 'biblioteca',
    texto: 'Você abre a carta com cuidado.\n\nAs palavras foram escritas por uma exploradora que desapareceu há muitos anos.\n\nEla descreve uma cidade perdida escondida em algum lugar do Brasil, cercada por riquezas, ruínas antigas e uma natureza praticamente intocada.\n\nNo final da carta há uma frase:\n\n\'Se você encontrou esta carta, talvez seja porque a cidade ainda está esperando por alguém que consiga encontrá-la.\'\n\nAgora você decide analisar o mapa.',
    escolhas: [
      { texto: 'Examinar o mapa com cuidado', proximo: 'passo-1' }
    ]
  },

  'passo-1': {
    titulo: 'O Mapa',
    imagem: 'mapa',
    texto: 'O mapa possui três símbolos:\n\n• uma montanha;\n• uma igreja;\n• um rio.\n\nUma anotação indica:\n\n\'Comece onde o passado ainda conversa com o presente.\'',
    escolhas: [
      { texto: 'Seguir para o Rio de Janeiro', proximo: 'passo-2' },
      { texto: 'Seguir para Pernambuco', proximo: 'passo-5' }
    ]
  },

  'passo-2': {
    titulo: 'Rio de Janeiro',
    imagem: 'rio-de-janeiro',
    texto: 'Você chega ao Rio de Janeiro e segue até uma região próxima ao Pico da Tijuca.\n\nDurante a caminhada, encontra uma pedra com uma inscrição semelhante à encontrada na carta.',
    escolhas: [
      { texto: 'Procurar a pista no topo', proximo: 'passo-3' },
      { texto: 'Desistir e voltar para casa', proximo: 'passo-4' }
    ]
  },

  'passo-3': {
    titulo: 'O Topo do Pico',
    imagem: 'pico-tijuca',
    texto: 'No topo, você encontra uma pequena caixa escondida entre as pedras.\n\nDentro existe uma anotação:\n\n\'A próxima pista está onde a floresta parece não ter fim.\'',
    escolhas: [
      { texto: 'Seguir para o Amazonas', proximo: 'passo-7' }
    ]
  },

  'passo-4': {
    titulo: 'Desistência',
    imagem: 'final-casa',
    texto: 'Talvez algumas histórias sejam feitas para permanecer desconhecidas.\n\nVocê voltou para casa, mas nunca conseguiu esquecer aquela carta.',
    escolhas: [
      { texto: 'Recomeçar a aventura', proximo: 'passo-0' }
    ]
  },

  'passo-5': {
    titulo: 'Pernambuco',
    imagem: 'olinda',
    texto: 'Você chega a Olinda.\n\nAs ruas históricas e as antigas igrejas despertam a sensação de que a pista realmente passou por aquele lugar.\n\nEntre construções antigas e ruas estreitas, você percebe que um dos símbolos do mapa aparece gravado em uma parede.',
    escolhas: [
      { texto: 'Investigar as igrejas antigas', proximo: 'passo-8' },
      { texto: 'Explorar as praias próximas', proximo: 'passo-6' }
    ]
  },

  'passo-6': {
    titulo: 'Praias',
    imagem: 'praia',
    texto: 'Você encontra uma pequena caverna escondida próxima ao litoral.\n\nDentro dela existe uma marca semelhante à do mapa, mas nenhuma pista útil.',
    escolhas: [
      { texto: 'Voltar e investigar as igrejas', proximo: 'passo-8' }
    ]
  },

  'passo-7': {
    titulo: 'Amazonas',
    imagem: 'rio-floresta',
    texto: 'Depois de horas de viagem, você finalmente chega à floresta.\n\nO som dos pássaros desaparece aos poucos.\n\nÀ sua frente existe um rio que se divide em duas direções.\n\nNo mapa, apenas uma delas está marcada.',
    escolhas: [
      { texto: 'Seguir pelo rio à esquerda', proximo: 'passo-9' },
      { texto: 'Seguir pelo rio à direita', proximo: 'passo-10' }
    ]
  },

  'passo-8': {
    titulo: 'O Mapa Antigo',
    imagem: 'mapa',
    texto: 'Você encontra novamente uma pista relacionada às igrejas antigas.\n\nApós analisar o mapa, percebe que ele aponta diretamente para o Amazonas.',
    escolhas: [
      { texto: 'Seguir novamente para o Amazonas', proximo: 'passo-7' }
    ]
  },

  'passo-9': {
    titulo: 'A Cachoeira',
    imagem: 'cachoeira',
    texto: 'O caminho leva a uma cachoeira escondida.\n\nAtrás da queda d\'água existem inscrições antigas.\n\nUma delas diz:\n\n\'Quando a água esconder o caminho, a cidade estará próxima.\'',
    escolhas: [
      { texto: 'Explorar a cidade perdida', proximo: 'passo-11' }
    ]
  },

  'passo-10': {
    titulo: 'O Rio à Direita',
    imagem: 'amazonia',
    texto: 'O rio leva a uma região pantanosa.\n\nVocê percebe que não existe nenhuma construção ou pista.\n\nO caminho parecia promissor, mas quanto mais você avançava, mais a floresta fechava o caminho.\n\nVocê percebe que escolheu a direção errada.',
    escolhas: [
      { texto: 'Retornar e tentar o outro rio', proximo: 'passo-12' }
    ]
  },

  'passo-11': {
    titulo: 'A Cidade Perdida',
    imagem: 'cidade-perdida',
    texto: 'Você atravessa a passagem escondida atrás da cachoeira.\n\nPor alguns segundos, não consegue acreditar no que está vendo.\n\nEntre as árvores existem enormes construções de pedra.\n\nTorres cobertas por plantas.\n\nEscadarias antigas.\n\nE no centro daquele lugar, uma praça que parecia ter sido abandonada há séculos.\n\nVocê encontrou a cidade perdida.\n\nFIM — A CIDADE PERDIDA FOI ENCONTRADA.',
    escolhas: [
      { texto: 'Jogar novamente', proximo: 'passo-0' }
    ]
  },

  'passo-12': {
    titulo: 'Retorno',
    imagem: 'cachoeira',
    texto: 'Você retorna pelo caminho correto e finalmente encontra a cachoeira.\n\nAs inscrições atrás da água confirmam que você está no lugar certo.',
    escolhas: [
      { texto: 'Explorar a cidade perdida', proximo: 'passo-11' }
    ]
  }
};

const cena = document.getElementById('cena');
const tituloEl = document.getElementById('titulo');
const textoEl = document.getElementById('texto');
const escolhasEl = document.getElementById('escolhas');

function irPara(id) {
  cena.classList.add('fade-out');

  setTimeout(() => {
    renderizarPasso(id);
    cena.classList.remove('fade-out');
  }, 450);
}

function renderizarPasso(id) {
  const passo = passos[id];

  if (!passo) return;

  cena.className = 'cena ' + passo.imagem;
  tituloEl.textContent = passo.titulo;
  textoEl.textContent = passo.texto;
  escolhasEl.innerHTML = '';

  passo.escolhas.forEach(opcao => {
    const botao = document.createElement('button');
    botao.textContent = opcao.texto;
    botao.addEventListener('click', () => irPara(opcao.proximo));
    escolhasEl.appendChild(botao);
  });
}

// Inicia o jogo no passo 0
renderizarPasso('passo-0');