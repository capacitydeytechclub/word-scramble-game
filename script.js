const words = [
  { word: "apple", hint: "A round fruit that can be red or green." },
  { word: "ocean", hint: "A vast body of salt water." },
  { word: "chair", hint: "A piece of furniture used for sitting." },
  { word: "bread", hint: "A baked food made from flour and water." },
  { word: "clock", hint: "An object that tells the time." },
  { word: "dream", hint: "Images and experiences in your mind while sleeping." },
  { word: "earth", hint: "The planet we live on." },
  { word: "flame", hint: "The bright, burning part of a fire." },
  { word: "grape", hint: "A small fruit that grows in bunches." },
  { word: "house", hint: "A building where people live." },
  { word: "juice", hint: "A drink made by squeezing fruit." },
  { word: "knife", hint: "A tool with a sharp blade used for cutting." },
  { word: "lemon", hint: "A yellow fruit with a sour taste." },
  { word: "music", hint: "Sounds arranged to create rhythm and melody." },
  { word: "night", hint: "The time between sunset and sunrise." },
  { word: "paper", hint: "A thin material used for writing or printing." },
  { word: "queen", hint: "A female monarch." },
  { word: "river", hint: "A natural stream of water flowing toward a lake or sea." },
  { word: "stone", hint: "A small piece of rock." },
  { word: "tiger", hint: "A large wild cat with dark stripes." },
  { word: "beach", hint: "A sandy or pebbly area beside the sea." },
  { word: "cloud", hint: "A visible mass of tiny water droplets in the sky." },
  { word: "dance", hint: "To move your body to the rhythm of music." },
  { word: "eagle", hint: "A large bird of prey with sharp eyesight." },
  { word: "forest", hint: "A large area covered with trees." },
  { word: "garden", hint: "An area where flowers or vegetables are grown." },
  { word: "hammer", hint: "A tool used to drive nails into wood." },
  { word: "island", hint: "A piece of land surrounded by water." },
  { word: "jungle", hint: "A dense tropical forest." },
  { word: "ladder", hint: "A structure with steps used for climbing." },
  { word: "mirror", hint: "A surface that reflects your image." },
  { word: "orange", hint: "A citrus fruit whose name is also a colour." },
  { word: "pencil", hint: "A writing tool with a graphite core." },
  { word: "rabbit", hint: "A small animal with long ears and a short tail." },
  { word: "school", hint: "A place where students go to learn." },
  { word: "travel", hint: "To go from one place to another." },
  { word: "window", hint: "An opening in a wall fitted with glass." },
  { word: "bridge", hint: "A structure built across a river, road, or gap." },
  { word: "candle", hint: "A stick of wax with a wick that gives light when lit." },
  { word: "desert", hint: "A very dry region that receives little rainfall." },
  { word: "engine", hint: "A machine that provides power to move a vehicle." },
  { word: "flower", hint: "The part of a plant that often has colourful petals." },
  { word: "guitar", hint: "A musical instrument usually played by strumming six strings." },
  { word: "helmet", hint: "Protective equipment worn on the head." },
  { word: "kitten", hint: "A young cat." },
  { word: "magnet", hint: "An object that attracts iron." },
  { word: "planet", hint: "A large, roughly spherical object that orbits a star." },
  { word: "puzzle", hint: "A problem or game that tests your ability to find a solution." },
  { word: "rocket", hint: "A vehicle that can carry people or equipment into space." },
  { word: "wallet", hint: "A small folding case used to carry money and cards." }
];

function getRandomWord() {
  const randomIndex = Math.floor(Math.random() * words.length);
  return words[randomIndex];
}

const wordElement = document.querySelector('.random-word');
const hintElement = document.querySelector('#hint');
const timerElement = document.querySelector('#timer');
const inputElement = document.querySelector('#user-input');
const checkButton = document.querySelector('#check-btn');
let currentWord;
let countdown;
let roundRequest = 0;

async function startRound() {
  const request = ++roundRequest;
  clearInterval(countdown);
  inputElement.disabled = true;
  checkButton.disabled = true;
  wordElement.textContent = 'Loading…';
  hintElement.textContent = '';
  timerElement.textContent = '60';
  const apiWord = await fetchWord(5);
  if (request !== roundRequest) return;
  const matchingWord = apiWord && words.find(entry => entry.word === apiWord.word);
  currentWord = matchingWord || getRandomWord();
  const letters = [...currentWord.word];
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  if (letters.join('') === currentWord.word) letters.push(letters.shift());
  wordElement.textContent = letters.join(' ').toUpperCase();
  hintElement.textContent = currentWord.hint;
  inputElement.value = '';
  inputElement.disabled = false;
  checkButton.disabled = false;
  let timeLeft = 60;
  timerElement.textContent = timeLeft;
  countdown = setInterval(() => {
    timerElement.textContent = --timeLeft;
    if (timeLeft === 0) {
      clearInterval(countdown);
      inputElement.disabled = true;
      checkButton.disabled = true;
      wordElement.textContent = currentWord.word.toUpperCase();
    }
  }, 1000);
}

checkButton.addEventListener('click', () => {
  if (inputElement.value.trim().toLowerCase() === currentWord.word) {
    clearInterval(countdown);
    alert('Correct!');
    startRound();
  } else {
    alert('Try again!');
  }
});
document.querySelector('#refresh-btn').addEventListener('click', startRound);
startRound();
