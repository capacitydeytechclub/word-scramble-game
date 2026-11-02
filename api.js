async function fetchWord(gameLevel) {
  const baseUrl = 'https://random-word-api.herokuapp.com/word?number=1';
  const levelObj = gameDifficulty.find(x=> x.level == gameLevel);
  if(levelObj == undefined){
    return;
  }
  const url = baseUrl + "&" + "diff=" + levelObj.diff + "lenght=" + levelObj.length;

  
  try {
    const response = await fetch(url);
    
    // Always check if the HTTP status code is OK (200-299)
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = await response.json(); // Parses JSON response into a JS object
    console.log(data);
  } catch (error) {
    console.error('There was a problem with the fetch operation:', error);
  }
}

const gameDifficulty = [
    {level: 1, diff: "Easy", length :4},
    {level:2, diff:'Easy', length:5} ,
    {level:3, diff:'Easy', length:8} 
]

fetchWord(1);