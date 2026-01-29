var words = ['YES', 'NO'
];
function randomWord(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

document.getElementById("word").textContent = randomWord(words);