(() => {
  const phraseDisplay = document.getElementById('phraseDisplay');
  const translationDisplay = document.getElementById('translationDisplay');
  const playBtn = document.getElementById('playBtn');
  const nextBtn = document.getElementById('nextBtn');
  const inputRepeat = document.getElementById('inputRepeat');
  const checkBtn = document.getElementById('checkBtn');
  const feedback = document.getElementById('feedback');
  const scoreDisplay = document.getElementById('score');
  const recordBtn = document.getElementById('recordBtn');
  const recognizedTextSpan = document.getElementById('recognizedText');

  // Ampliada a biblioteca de frases para 100 frases do cotidiano
  const phrases = [
    { en: "How are you today?", pt: "Como você está hoje?" },
    { en: "I like to eat apples.", pt: "Eu gosto de comer maçãs." },
    { en: "Can you help me, please?", pt: "Você pode me ajudar, por favor?" },
    { en: "It's a beautiful sunny day.", pt: "Está um lindo dia ensolarado." },
    { en: "I'm going to the supermarket.", pt: "Eu vou ao supermercado." },
    { en: "What time is it?", pt: "Que horas são?" },
    { en: "I love learning new languages.", pt: "Eu amo aprender novos idiomas." },
    { en: "This is my favorite book.", pt: "Este é meu livro favorito." },
    { en: "Please speak slowly.", pt: "Por favor, fale devagar." },
    { en: "Where is the nearest bus stop?", pt: "Onde fica o ponto de ônibus mais próximo?" },
    { en: "Do you want a cup of coffee?", pt: "Você quer uma xícara de café?" },
    { en: "I am very tired today.", pt: "Eu estou muito cansado hoje." },
    { en: "Can you open the window?", pt: "Você pode abrir a janela?" },
    { en: "What is your favorite movie?", pt: "Qual é seu filme favorito?" },
    { en: "He is my best friend.", pt: "Ele é meu melhor amigo." },
    { en: "I need to study for the exam.", pt: "Eu preciso estudar para o exame." },
    { en: "We will travel next week.", pt: "Nós vamos viajar na próxima semana." },
    { en: "How much does it cost?", pt: "Quanto isso custa?" },
    { en: "They like to play soccer.", pt: "Eles gostam de jogar futebol." },
    { en: "I am learning to cook.", pt: "Estou aprendendo a cozinhar." },
    { en: "Can you write it down?", pt: "Você pode escrever isso?" },
    { en: "I would like some water.", pt: "Eu gostaria de um pouco de água." },
    { en: "She lives in New York.", pt: "Ela mora em Nova York." },
    { en: "What do you want to eat?", pt: "O que você quer comer?" },
    { en: "Please close the door.", pt: "Por favor, feche a porta." },
    { en: "The weather is very nice.", pt: "O tempo está muito bom." },
    { en: "I am happy today.", pt: "Estou feliz hoje." },
    { en: "Can I ask you a question?", pt: "Posso te fazer uma pergunta?" },
    { en: "We have a meeting at noon.", pt: "Temos uma reunião ao meio-dia." },
    { en: "This is a difficult task.", pt: "Esta é uma tarefa difícil." },
    { en: "I prefer tea to coffee.", pt: "Eu prefiro chá a café." },
    { en: "Let's go for a walk.", pt: "Vamos dar uma caminhada." },
    { en: "I am reading a good book.", pt: "Estou lendo um bom livro." },
    { en: "Can you speak more slowly?", pt: "Você pode falar mais devagar?" },
    { en: "The children are playing.", pt: "As crianças estão brincando." },
    { en: "I need some rest.", pt: "Eu preciso de descanso." },
    { en: "He is cooking dinner.", pt: "Ele está preparando o jantar." },
    { en: "My car is very old.", pt: "Meu carro é muito velho." },
    { en: "Do you understand the instructions?", pt: "Você entende as instruções?" },
    { en: "She is a good teacher.", pt: "Ela é uma boa professora." },
    { en: "I want to learn English.", pt: "Eu quero aprender inglês." },
    { en: "We are friends.", pt: "Nós somos amigos." },
    { en: "This is my house.", pt: "Esta é minha casa." },
    { en: "He likes to watch movies.", pt: "Ele gosta de assistir filmes." },
    { en: "Can you lend me some money?", pt: "Você pode me emprestar dinheiro?" },
    { en: "I need to buy groceries.", pt: "Eu preciso comprar mantimentos." },
    { en: "Please call me later.", pt: "Por favor, me ligue mais tarde." },
    { en: "The book is on the table.", pt: "O livro está sobre a mesa." },
    { en: "She has a cat.", pt: "Ela tem um gato." },
    { en: "What is your name?", pt: "Qual é seu nome?" },
    { en: "I am cold.", pt: "Estou com frio." },
    { en: "Can you help me with this?", pt: "Você pode me ajudar com isso?" },
    { en: "I love music.", pt: "Eu amo música." },
    { en: "We live in a big city.", pt: "Nós moramos em uma grande cidade." },
    { en: "This is delicious.", pt: "Isto é delicioso." },
    { en: "He is very tall.", pt: "Ele é muito alto." },
    { en: "I like to travel.", pt: "Eu gosto de viajar." },
    { en: "She is studying now.", pt: "Ela está estudando agora." },
    { en: "Where do you live?", pt: "Onde você mora?" },
    { en: "Please sit down.", pt: "Por favor, sente-se." },
    { en: "I am hungry.", pt: "Estou com fome." },
    { en: "Can I have some coffee?", pt: "Posso tomar um pouco de café?" },
    { en: "The weather is cold.", pt: "O tempo está frio." },
    { en: "I am learning a lot.", pt: "Estou aprendendo muito." },
    { en: "This is my family.", pt: "Esta é a minha família." },
    { en: "He is playing football.", pt: "Ele está jogando futebol." },
    { en: "Can you open the window?", pt: "Você pode abrir a janela?" },
    { en: "I have two brothers.", pt: "Eu tenho dois irmãos." },
    { en: "She likes to read books.", pt: "Ela gosta de ler livros." },
    { en: "We are going to the park.", pt: "Vamos ao parque." },
    { en: "What do you do for work?", pt: "O que você faz para trabalhar?" },
    { en: "I need to rest.", pt: "Preciso descansar." },
    { en: "Please turn off the light.", pt: "Por favor, desligue a luz." },
    { en: "He is a doctor.", pt: "Ele é médico." },
    { en: "I like to listen to music.", pt: "Eu gosto de ouvir música." },
    { en: "She is very kind.", pt: "Ela é muito gentil." },
    { en: "We have a lot of homework.", pt: "Temos muita lição de casa." },
    { en: "Can you drive a car?", pt: "Você sabe dirigir carro?" },
    { en: "I like to watch TV.", pt: "Eu gosto de assistir TV." },
    { en: "The coffee is hot.", pt: "O café está quente." },
    { en: "I enjoy cooking.", pt: "Eu gosto de cozinhar." },
    { en: "She is waiting for you.", pt: "Ela está te esperando." }
  ];

  let currentPhrase = null;
  let score = 0;
  let recognition = null;
  let isRecording = false;
  let recognitionTimeout;

  function normalize(text) {
    return text.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
  }

  function getRandomPhrase() {
    const index = Math.floor(Math.random() * phrases.length);
    return phrases[index];
  }

  function updateUIForNewPhrase(phrase) {
    phraseDisplay.textContent = phrase.en;
    translationDisplay.textContent = phrase.pt;
    inputRepeat.value = '';
    recognizedTextSpan.textContent = '';
    feedback.textContent = '';
    scoreDisplay.textContent = score;
  }

  function speak(phrase) {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta síntese de voz.');
      return;
    }
    const utterance = new SpeechSynthesisUtterance(phrase);
    utterance.lang = 'en-US';
    utterance.onend = () => {
      feedback.textContent = 'Clique em Nova Frase para continuar.';
    };
    window.speechSynthesis.speak(utterance);
  }

  function startNewRound() {
    currentPhrase = getRandomPhrase();
    updateUIForNewPhrase(currentPhrase);
  }

  playBtn.addEventListener('click', () => {
    if (!currentPhrase) {
      feedback.textContent = 'Clique em "Nova Frase" para começar.';
      return;
    }
    speak(currentPhrase.en);
  });

  nextBtn.addEventListener('click', () => {
    startNewRound();
  });

  checkBtn.addEventListener('click', () => {
    if (!currentPhrase) {
      feedback.textContent = 'Clique em "Nova Frase" primeiro.';
      return;
    }
    const userText = normalize(inputRepeat.value);
    const correct = normalize(currentPhrase.en);

    if (userText === correct) {
      feedback.textContent = 'Muito bem! Você repetiu corretamente.';
      score++;
      scoreDisplay.textContent = score;
      inputRepeat.value = '';
    } else {
      feedback.textContent = 'Não corresponde. Tente novamente.';
    }
  });

  function setupRecognition() {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      recordBtn.disabled = true;
      recordBtn.textContent = 'Gravação não suportada';
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => {
      isRecording = true;
      recordBtn.textContent = 'Gravando... Clique para parar';
      recordBtn.classList.add('recording');

      recognitionTimeout = setTimeout(() => {
        if (recognition && isRecording) recognition.stop();
      }, 7000);
    };

    recognition.onend = () => {
      isRecording = false;
      recordBtn.textContent = 'Gravar voz';
      recordBtn.classList.remove('recording');
      clearTimeout(recognitionTimeout);
      feedback.textContent = 'Gravação finalizada';
    };

    recognition.onerror = (event) => {
      feedback.textContent = 'Erro na gravação: ' + event.error;
      isRecording = false;
      recordBtn.textContent = 'Gravar voz';
      recordBtn.classList.remove('recording');
      clearTimeout(recognitionTimeout);
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i].transcript;
        }
      }
      if (finalTranscript) {
        recognizedTextSpan.textContent = finalTranscript;
        inputRepeat.value = finalTranscript;
      } else {
        recognizedTextSpan.textContent = interimTranscript;
      }
    };
  }

  recordBtn.addEventListener('click', () => {
    if (!recognition) return;
    if (isRecording) {
      recognition.stop();
    } else {
      recognition.start();
      feedback.textContent = 'Gravando, fale agora...';
    }
  });

  phraseDisplay.textContent = 'Clique em "Nova Frase" para começar.';
  translationDisplay.textContent = '';
  scoreDisplay.textContent = '0';

  setupRecognition();
})();
