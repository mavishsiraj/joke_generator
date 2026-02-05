async function getJoke() {
    const jokeText = document.getElementById("joke");
    jokeText.innerText = "Loading... ";

    try {
        const response = await fetch("https://official-joke-api.appspot.com/random_joke");
        const data = await response.json();

        jokeText.innerText = `${data.setup}  ${data.punchline}`;
    } catch (error) {
        jokeText.innerText = "Failed to load joke. Try again!";
    }
}
