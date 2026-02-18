import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  const upperSymbol = document.getElementById ("upperSymbol");
  const number = document.getElementById ("number");
  const lowerSymbol = document.getElementById ("lowerSymbol");

  let cardNumber = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  let symbols = ["♠","♥","♦","♣"];
  let randomNumber = Math.floor (Math.random() * 13) ;
  let randomSymbols = Math.floor (Math.random () * symbols.length) ;
  const suit = symbols[randomSymbols];
  

  number.textContent = cardNumber[randomNumber];
  upperSymbol.textContent = suit;
  lowerSymbol.textContent = suit;
  
  const color = (suit === "♥" || suit === "♦") ? "red" : "black";
  number.style.color = color;
  upperSymbol.style.color = color;
  lowerSymbol.style.color = color;

  
}
