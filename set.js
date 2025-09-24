let Quote = [
  {
     name: "The science of today is the technology of tomorrow." 
},
  {
     name: "Quick decisions are unsafe decisions." 
},
  {
     name: "But what do we know of the heart nearest to our own? What do we know of our own heart?" 
},
  {
     name: "The artist is nothing without the gift, but the gift is nothing without work." 
},
  {
     name: "Autumn is my favorite season."
 },
  {
     name: "The only time a woman really succeeds in changing a man is when he is a baby." 
},
   {
     name: "I often quote myself. It adds spice to my conversation."
},
   {
     name: "The essential conditions of everything you do must be choice, love, passion." 
}
];

let color = [
  { 
    backgroundColor: "#FFD700",
    color:"#000000",   
},
  { 
    backgroundColor: "#FFB6C1",
    color:"#000000",
},
  { 
    backgroundColor: "#98FB98",
   color:"#000000",
   },
  { 
    backgroundColor: "#87CEFA",
    color:"#000000",
 },
  { 
    backgroundColor: "#FFA07A",
    color:"#000000",
},
  { 
    backgroundColor: "#DA70D6",
    color: "#000000",

},
  { 
    backgroundColor: "#40E0D0",
    color:"#000000",

},
  { 
    backgroundColor: "#F08080",
    color:"#000000",
}
];

const btn = document.getElementById("showBtn");
const quoteBox = document.getElementById("Quote");
const timerBox = document.getElementById("Timer");

let countdownId;

function showQuote() {
  const randomQuote = Quote[Math.floor(Math.random() * Quote.length)];
  const randomColor = color[Math.floor(Math.random() * color.length)];

 
  quoteBox.textContent = randomQuote.name;
  quoteBox.style.display = "block";
 quoteBox.style.opacity = "0"; 
  setTimeout(() => quoteBox.style.opacity = "1", 50);
  
  document.body.style.backgroundColor = randomColor.backgroundColor;
  quoteBox.style.color = randomColor.color;


 const shadowColor = randomColor.backgroundColor === "#DA70D6" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.3)";

   quoteBox.style.textShadow = `2px 2px 4px ${shadowColor}`;
//   quoteBox.style.border = "2px solid black"; 
  quoteBox.style.boxShadow = "2px 3px 6px rgba(4,6,7,0.4)";

  let timeLeft = 10;
  timerBox.textContent = ` ${timeLeft}s`;

  clearInterval(countdownId);
  countdownId = setInterval(() => {
    timeLeft--;
    if (timeLeft > 0) {
      timerBox.textContent = ` ${timeLeft}s`;
    } else {
      clearInterval(countdownId);
      timerBox.textContent = "";
     setTimeout(() => quoteBox.style.display = "none", 500);
      document.body.style.backgroundColor = "white"; 
    }
  }, 1000);
}


btn.addEventListener("click", () => {
  showQuote();
});


