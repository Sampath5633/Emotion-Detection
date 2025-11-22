// 🎵 SONG PLAYLISTS BASED ON EMOTION
const SONGS_BY_EMOTION = {

    Happy: [
        "https://open.spotify.com/embed/track/6b8Be6ljOzmkOmFslEb23P",
        "https://open.spotify.com/embed/track/7qiZfU4dY1lWllzX7mPBI3",
        "https://open.spotify.com/embed/track/4NHQUGzhtTLFvgF5SZesLK",
        "https://open.spotify.com/embed/track/3F5CgOJ1yU2Xn3nFnI7Xo8",
        "https://open.spotify.com/embed/track/1rfofaqEpACxVEHIZBJe6W",
        "https://open.spotify.com/embed/track/6K4t31amVTZDgR3sKmwUJJ",
        "https://open.spotify.com/embed/track/3ZFTkvIE7kyPt6Nu3PEa7V",
        "https://open.spotify.com/embed/track/02MWAaffLxlfxAUY7c5dvx",
        "https://open.spotify.com/embed/track/5QO79kh1waicV47BqGRL3g",
        "https://open.spotify.com/embed/track/3DarAbFujv6eYNliUTyqtz",
        "https://open.spotify.com/embed/track/6UelLqGlWMcVH1E5c4H7lY",
        "https://open.spotify.com/embed/track/1JSTJqkT5qHq8MDJnJbRE1",
        "https://open.spotify.com/embed/track/4uUG5RXrOk84mYEfFvj3cK",
        "https://open.spotify.com/embed/track/1knmLk5l7si3XUXhC5nM7C",
        "https://open.spotify.com/embed/track/7BKLCZ1jbUBVqRi2FVlTVw",
        "https://open.spotify.com/embed/track/5N5k9nd479b1XP5J0Vf6Fg",
        "https://open.spotify.com/embed/track/6oJ6le65B3SEqPwMRNXWjY",
        "https://open.spotify.com/embed/track/2XU0oxnq2qxCpomAAuJY8K",
        "https://open.spotify.com/embed/track/4iV5W9uYEdYUVa79Axb7Rh",
        "https://open.spotify.com/embed/track/56HRZq7k2qIDBI8F8GZ5oD"
    ],

    Sad: [
        "https://open.spotify.com/embed/track/2RSHsoi04658QL5xgQVov3",
        "https://open.spotify.com/embed/track/4xqrdfXkTW4T0RauPLv3WA",
        "https://open.spotify.com/embed/track/5jE48hhRu8E6zBDPRSkEq7",
        "https://open.spotify.com/embed/track/4RvWPyQ5RL0ao9LPZeSouE",
        "https://open.spotify.com/embed/track/0yLdNVWF3Srea0uzk55zFn",
        "https://open.spotify.com/embed/track/3ZCTVFBt2Brf31RLEnCkWJ",
        "https://open.spotify.com/embed/track/7qEHsqek33rTcFNT9PFqLf",
        "https://open.spotify.com/embed/track/1TfqLAPs4K3s2rJMoCokcS",
        "https://open.spotify.com/embed/track/5sNESr6pQfIhL3krM8CtZn",
        "https://open.spotify.com/embed/track/2kJwzbxV2ppxnQoYw4GLBZ",
        "https://open.spotify.com/embed/track/0Xk15jHKly4c1ZfVHS9k57",
        "https://open.spotify.com/embed/track/4IxcxHDoHxfHB8MRfD44PX",
        "https://open.spotify.com/embed/track/7pKfPomDEeI4TPT6EOYjn9",
        "https://open.spotify.com/embed/track/1wJbq6uuZ7dbpqL6EZJYDK",
        "https://open.spotify.com/embed/track/6w7hJz9G3rkiQmJ3yFWA1A",
        "https://open.spotify.com/embed/track/1ja2sS4htcjQ9k1JH0wZqI",
        "https://open.spotify.com/embed/track/2NmsngXHeH8lvlIPP2jEJ9",
        "https://open.spotify.com/embed/track/4MRvA5hgbf28pQ5e0siJmq",
        "https://open.spotify.com/embed/track/5dw7K3VBxJEGY6PRRzYfpK",
        "https://open.spotify.com/embed/track/0Ryd8975WihbObpp5cPW1t"
    ],

    Angry: [
        "https://open.spotify.com/embed/track/5fwSHlTEWpluwOM0Sxnh5k",
        "https://open.spotify.com/embed/track/3UmaczJpikHgJFyBTAJVoz",
        "https://open.spotify.com/embed/track/3sNVsP50132BTNlImLx70i",
        "https://open.spotify.com/embed/track/5W3cjX2J3tjhG8zb6u0qHn",
        "https://open.spotify.com/embed/track/6mFkJmJqdDVQ1REhVfGgd1",
        "https://open.spotify.com/embed/track/6habFhsOp2NvshLv26DqMb",
        "https://open.spotify.com/embed/track/0V3wPSX9ygBnCm8psDIegu",
        "https://open.spotify.com/embed/track/4m3pJ7TmgL9DjKfYbda98H",
        "https://open.spotify.com/embed/track/5GhQiRkGuqzpWZSE7OU4Se",
        "https://open.spotify.com/embed/track/3eW6ZHZ9VzH0uTEwgZ07RA",
        "https://open.spotify.com/embed/track/1HNkqx9Ahdgi1Ixy2xkKkL",
        "https://open.spotify.com/embed/track/5jQI2r1RdgtuT8S3iG8zFC",
        "https://open.spotify.com/embed/track/0di4x6zhp1Zl7kYjT3hHCm",
        "https://open.spotify.com/embed/track/40riOy7x9W7GXjyGp4pjAv",
        "https://open.spotify.com/embed/track/3YRSYcD8YvI9OBkMLd6F6V",
        "https://open.spotify.com/embed/track/2hpccD0Me0HnhJxKj4Awhn",
        "https://open.spotify.com/embed/track/0KKkJNfGyhkQ5aFogxQAPU",
        "https://open.spotify.com/embed/track/0B8QzDHqwd0fnNguJZ4p9a",
        "https://open.spotify.com/embed/track/5Q0Nhxo0l2bP3pNjpGJwV1",
        "https://open.spotify.com/embed/track/6mUdeDZCsExyJLMdAfDuwh"
    ],

    Surprise: [
        "https://open.spotify.com/embed/track/0VjIjW4GlUZAMYd2vXMi3b",
        "https://open.spotify.com/embed/track/3AJwCDFwMb4mEu4U0hFaou",
        "https://open.spotify.com/embed/track/6PQ88X9TkUIAUIZJHW2upE",
        "https://open.spotify.com/embed/track/24Yi9hE78yPEbZ4kxyoXAI",
        "https://open.spotify.com/embed/track/4NHQUGzhtTLFvgF5SZesLK",
        "https://open.spotify.com/embed/track/3tC0AuSx4cQWGcCGXjUq4Q",
        "https://open.spotify.com/embed/track/3e9HZxeyfWwjeyPAMmWSSQ",
        "https://open.spotify.com/embed/track/7BKLCZ1jbUBVqRi2FVlTVw",
        "https://open.spotify.com/embed/track/2XU0oxnq2qxCpomAAuJY8K",
        "https://open.spotify.com/embed/track/6f3Slt0GbA2bPZlz0aIFXN",
        "https://open.spotify.com/embed/track/6PQ88X9TkUIAUIZJHW2upE",
        "https://open.spotify.com/embed/track/0TK2YIli7K1leLovkQiNik",
        "https://open.spotify.com/embed/track/2takcwOaAZWiXQijPHIx7B",
        "https://open.spotify.com/embed/track/4IxcxHDoHxfHB8MRfD44PX",
        "https://open.spotify.com/embed/track/4J4dxIPoFYd7o4pZt8NEpz",
        "https://open.spotify.com/embed/track/3tC0AuSx4cQWGcCGXjUq4Q",
        "https://open.spotify.com/embed/track/7BKLCZ1jbUBVqRi2FVlTVw",
        "https://open.spotify.com/embed/track/2XU0oxnq2qxCpomAAuJY8K",
        "https://open.spotify.com/embed/track/3AJwCDFwMb4mEu4U0hFaou",
        "https://open.spotify.com/embed/track/0VjIjW4GlUZAMYd2vXMi3b"
    ],

    Fear: [
        "https://open.spotify.com/embed/track/2dpaYNEQHiRxtZbfNsse99",
        "https://open.spotify.com/embed/track/5QO79kh1waicV47BqGRL3g",
        "https://open.spotify.com/embed/track/7lPN2DXiMsVn7XUKtOW1CS",
        "https://open.spotify.com/embed/track/0V6a6rA0gUJeRbVungsWkB",
        "https://open.spotify.com/embed/track/0rKtyWc8bvkriBthvHKY8d",
        "https://open.spotify.com/embed/track/6c5QFQ9xGPbxDqBIc7qUFh",
        "https://open.spotify.com/embed/track/3tjFYV6RSFtuktYl3ZtYcq",
        "https://open.spotify.com/embed/track/3yfqSUWxFvZELEM4PmlwIR",
        "https://open.spotify.com/embed/track/2K87XMYnUMqLcX3zvtAF4G",
        "https://open.spotify.com/embed/track/4iV5W9uYEdYUVa79Axb7Rh",
        "https://open.spotify.com/embed/track/68WcHIErjVVaQ0jXAvP0QJ",
        "https://open.spotify.com/embed/track/4fouWK6XVHhzl78KzQ1UjL",
        "https://open.spotify.com/embed/track/7qEHsqek33rTcFNT9PFqLf",
        "https://open.spotify.com/embed/track/2cl1iI5kN3NzWuzudG2LzG",
        "https://open.spotify.com/embed/track/6lsyJ5kaBSkb5f92hLWITt",
        "https://open.spotify.com/embed/track/1slWjYdyC6xji3w8yqJ1EZ",
        "https://open.spotify.com/embed/track/4lRnXUo2yRBxqlNDTI3pUZ",
        "https://open.spotify.com/embed/track/40riOy7x9W7GXjyGp4pjAv",
        "https://open.spotify.com/embed/track/3e9HZxeyfWwjeyPAMmWSSQ",
        "https://open.spotify.com/embed/track/0VVN9yTQnSXRpAu6oE3b9w"
    ]

};


// 🚀 Get emotion from backend every second
async function fetchEmotion() {
    try {
        const res = await fetch("../current_emotion.txt?cache=" + Date.now());
        const emotionText = (await res.text()).trim();

        document.getElementById("emotion").innerText = emotionText || "Detecting...";

        return emotionText;
    } catch (err) {
        console.error("Error fetching emotion:", err);
        return null;
    }
}

// 🎵 Pick a random non-repeating song based on emotion
let lastPlayed = {};

function getSongForEmotion(emotion) {
    const list = SONGS_BY_EMOTION[emotion];
    if (!list) return null;

    // Filter out last played
    let filtered = list.filter(url => url !== lastPlayed[emotion]);

    // Select random
    const randomSong = filtered[Math.floor(Math.random() * filtered.length)];

    // Store as last played
    lastPlayed[emotion] = randomSong;

    return randomSong;
}

// ▶ Play recommended song
document.getElementById("playMusicBtn").addEventListener("click", async () => {
    const emotion = await fetchEmotion();
    if (!emotion) return;

    const songURL = getSongForEmotion(emotion);

    const player = document.getElementById("spotifyPlayer");
    player.style.display = "block";

    // Spotify autoplay trick
    player.src = songURL + "?autoplay=1&mute=0&playsinline=1";
});



// 🔄 Keep updating emotion text every second
setInterval(fetchEmotion, 1000);
