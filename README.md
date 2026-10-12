# Word Scramble Game 🧩

## What are we making?

We are making a fun word game!

The computer picks a word, then **mixes up its letters** like shaking letters in a bag.
For example, `CANVAS` might show up as `N C A A V S`.

You read a small clue (we call it a **hint**), guess the real word, and type it in.
But hurry! You only have **30 seconds** before time runs out. ⏰

Want to see the finished game? Play it here:
👉 <https://codingnepalweb.com/demos/word-scramble-game-javascript/>

## What is already done for you?

| File | What it does | Do you need to change it? |
| --- | --- | --- |
| `index.html` | The **bones** of the page: the title, the box, the input, the buttons | **A little.** Only to connect it to your JavaScript (see Task 0) |
| `style.css` | The **clothes** of the page: colours, sizes, and where things sit | No |
| `script.js` | The **brain** of the page. It already has a list of 50 words, each with a hint | **Yes! This is your job** |

Right now the page shows words like `{random word}`, `{hint sentence}` and `{time}`.
Those are just empty seats. Your JavaScript will put the real things in those seats.

## Your job

Write JavaScript in `script.js` so the game works by itself.
Here is what the game must do, one step at a time.

### ✅ Task 0: Connect the HTML to your JavaScript

Your JavaScript is the brain, but the brain must be **plugged in** before it can work. 🔌

- Open the page with **Live Server** and look in the **Console** (right-click the page, click **Inspect**, then open the **Console** tab).
- Do you see a red error about `export`? That means the brain is not plugged in the right way yet.
- Clue: `script.js` uses the word `export`. A plain `<script>` tag does not understand that word.
  Find out what to add to the `<script>` tag in `index.html` so it becomes a **module**.
- You may also add an `id` or `class` to any part of the page you want to grab with JavaScript.
  For example, you could give the hint `<p>` an `id="hint"` so it is easy to find.
- Do not change how the page looks. Only change what helps your JavaScript find things and run.

### ✅ Task 1: Pick a word

- When the page opens, the game picks **one word** from the `words` list, by chance.
- Tip: the function `getRandomWord()` already does this for you. Call it and keep what it gives you in a variable.

### ✅ Task 2: Mix up the letters

- Take the word and **shuffle** its letters so they are in a new order.
- Show the mixed-up letters on the page, in the big `{random word}` spot.
- Make the letters **BIG** (capital letters) with a **space** between them, like `N C A A V S`.

### ✅ Task 3: Show the hint

- Put the hint for that word in the `{hint sentence}` spot.
- Example: `Hint: Piece of fabric for oil painting`

### ✅ Task 4: Start the 30 second clock

- Show `30` in the `{time}` spot.
- Every **1 second**, take away 1: 30, 29, 28 ... all the way to 0.
- When it reaches **0**:
  1. Show a pop-up message (an **alert**): `Time out! GARDEN was the correct word`
  2. Then start a **new** mixed-up word, and the clock goes back to 30.

### ✅ Task 5: The "Check Word" button

When the player clicks **Check Word**, look at what they typed:

| What the player typed | What the game does |
| --- | --- |
| Nothing (the box is empty) | Alert: `Please enter a word!` |
| The wrong word | Alert: `Oops! That is not the correct word. Try again!` (keep the same word and keep the clock going) |
| The **right** word | Alert: `Congrats! GARDEN is the correct word`. When the player clicks **OK**, show a **new** word and start the clock again from 30 |

> Big letters and small letters should not matter.
> `garden`, `Garden` and `GARDEN` are **all** correct.

### ✅ Task 6: The "Refresh Word" button

- When the player clicks **Refresh Word**, show a **new** mixed-up word and its hint.
- The clock goes back to **30**.

### ✅ Task 7: Clean up for each new word

Every time a new word shows up:

- Empty the input box, so the old guess is gone.
- Stop the old clock before starting a new one. (If you forget, two clocks run at the same time and the numbers go down **twice as fast**! 😵)

### ⭐ Bonus task: No repeats

- If the player already guessed a word correctly, **do not show that word again**.
- Tip: keep a list of words that were answered correctly. When you pick a new word, if it is already in that list, pick again.
- Extra star ⭐⭐: when **all** 50 words have been answered, show `You finished all the words! 🎉` and start over with an empty list.

## New words you will meet

Think of these as new tools in your toolbox. 🧰

| Tool | What it means, in simple words | Tiny example |
| --- | --- | --- |
| `document.querySelector()` | "Go find this thing on the page for me." | `document.querySelector(".random-word")` |
| `.innerText` | The words written inside a thing on the page. You can read it or change it. | `timerBox.innerText = 30;` |
| `.value` | What the player typed in the input box. | `inputBox.value` |
| `.split("")` | Breaks a word into single letters. | `"cat".split("")` → `["c", "a", "t"]` |
| `.join(" ")` | Glues letters back together, with a space between them. | `["c", "a", "t"].join(" ")` → `"c a t"` |
| `.toUpperCase()` / `.toLowerCase()` | Makes letters BIG or small. | `"cat".toUpperCase()` → `"CAT"` |
| `.trim()` | Cuts off empty spaces at the start and end. | `" cat ".trim()` → `"cat"` |
| `Math.random()` | Gives a surprise number, like rolling a dice. | Used to shuffle letters |
| `setInterval()` | "Do this job again and again, every few seconds." | Used for the clock |
| `clearInterval()` | "Stop doing that job now." | Used to stop the clock |
| `alert()` | Shows a pop-up message with an **OK** button. | `alert("Hello!");` |
| `addEventListener("click", ...)` | "When someone clicks this button, do this job." | `checkBtn.addEventListener("click", checkWord);` |
| `.includes()` | Asks a list: "Do you already have this?" Answers `true` or `false`. | `["cat", "dog"].includes("cat")` → `true` |

### Which parts of the page do you need?

| On the page | How to grab it |
| --- | --- |
| The mixed-up word | `document.querySelector(".random-word")` |
| The hint | `document.querySelector("p")` (it is the first `<p>` on the page), or `document.querySelector("#hint")` if you gave it an `id` in Task 0 |
| The clock number | `document.querySelector("#timer")` |
| The input box | `document.querySelector("#user-input")` |
| Refresh Word button | `document.querySelector("#refresh-btn")` |
| Check Word button | `document.querySelector("#check-btn")` |

## A little help with shuffling 🃏

Shuffling is like mixing a deck of cards. Here is one simple way to think about it:

1. Break the word into letters: `["g", "a", "r", "d", "e", "n"]`
2. Go through the letters one by one.
3. For each letter, pick **another** letter by chance and **swap** their places.
4. Glue the letters back together.

Try writing this yourself first. If you get stuck, ask for help. That is OK! 🙂

## How to test your game

Open `index.html` with **Live Server** in VS Code, then check each box:

- [ ] The Console has no red errors
- [ ] When the page opens, I see mixed-up letters, a hint and the number 30
- [ ] The number goes down by 1 every second
- [ ] At 0, I see the "Time out!" message, then a new word comes
- [ ] Clicking **Check Word** with an empty box shows "Please enter a word!"
- [ ] A wrong word shows "Oops!" and the same word stays
- [ ] The right word shows "Congrats! ... is the correct word", then a new word comes
- [ ] Typing the answer in small letters still works
- [ ] **Refresh Word** gives a new word and the clock goes back to 30
- [ ] The clock never goes down two numbers at a time
- [ ] ⭐ Bonus: a word I got right does not come back again

## How to hand in your work 📬

Think of it like this:

- The class project is the **teacher's notebook**. You cannot write in it.
- A **fork** is your **own copy** of the notebook. You can write anything in it.
- A **branch** is a **new page** in your copy, just for this homework.
- A **Pull Request** (we call it a **PR**) is you **raising your hand** and saying: "Teacher, please look at my work!"

### Step 1: Make your own copy (fork)

1. Go to <https://github.com/capacitydeytechclub/word-scramble-game>
2. Click the **Fork** button at the top right.
3. Click **Create fork**. Now you have your own copy on your GitHub account.

### Step 2: Bring your copy to your computer (clone)

1. On **your** fork, click the green **Code** button and copy the link.
2. Open the **Terminal** in VS Code and type (put your own link in):

   ```bash
   git clone https://github.com/YOUR-USERNAME/word-scramble-game.git
   cd word-scramble-game
   ```

### Step 3: Make a new page with your name (branch)

Use your first name and last name, in small letters, with a `-` between them:

```bash
git checkout -b firstname-lastname
```

Example: `git checkout -b ada-obi`

### Step 4: Do your homework

Write your code. Test it with the checklist above.

### Step 5: Save your work and send it to GitHub (commit and push)

Do this every time you finish a piece of work. Small saves are good!

```bash
git add .
git commit -m "Add the countdown timer"
git push origin firstname-lastname
```

> The words inside `" "` are a short note about what you did. Change them each time.

### Step 6: Raise your hand (open a Pull Request)

1. Go to **your** fork on GitHub. You will see a yellow box with a **Compare & pull request** button. Click it.
2. Check the top of the page says:
   **base repository:** `capacitydeytechclub/word-scramble-game`, **base:** `main`
   ← **head repository:** your fork, **compare:** your `firstname-lastname` branch
3. For the **title**, write: `Your Full Name - Word Scramble`
4. In the box below, tell the teacher:
   - Which tasks you finished
   - Did you do the bonus? ⭐
   - Anything you got stuck on
5. Click **Create pull request**. 🎉

### Want to fix something after you sent it?

Easy! Just do **Step 5** again on the same branch.
Your Pull Request will update **by itself**. Do **not** make a new one.

> 🙋 Your Pull Request will **not** be merged into the class project. That is normal!
> The teacher will read your code, leave comments, and then close it when it is marked.

## Helpful tips

- **Small steps win.** Make one task work before you start the next one.
- **Use `console.log()`** to peek at your variables. Right-click the page, click **Inspect**, then open the **Console** tab to see what it prints.
- **Red words in the Console?** That is the computer telling you where it got confused. Read it slowly. It often tells you the line number.
- **Do not delete the `words` list!** Your game needs it.

Have fun, and good luck! 🚀
