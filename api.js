async function fetchWord(gameLevel) {
  const baseUrl = 'https://random-word-api.herokuapp.com/word?number=3';
  const levelObj = gameDifficulty.find(x => x.level === gameLevel);

  if(levelObj === undefined){
    return;
  }

  const apiUrl = baseUrl + "&" + "diff=" + levelObj.level + "&" + "length=" + levelObj.length;

  try {
    const response = await fetch(apiUrl, { signal: AbortSignal.timeout(5000) });
    
    // Always check if the HTTP status code is OK (200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = await response.json();

    console.log("data", data)
    if (!Array.isArray(data)) throw new Error('Invalid word response');
    const word = data.find(value => typeof value === 'string' && /^[a-z]{2,}$/i.test(value));
    if (!word) throw new Error('No valid word received');
    return { word: word.toLowerCase() };
  } catch (error) {
    console.warn('Word API unavailable; using the local word list.', error);
    return null;
  }
}

const gameDifficulty = [
    {level: 1, diff: 'Easy', length:4},
    {level: 2, diff: 'Medium-Easy', length:5} ,
    {level: 3, diff: 'Medium - Moderately', length:6},
    {level: 4, diff: 'Medium-Hard', length:8},
    {level: 5, diff: 'Hard', length:10} 
]



