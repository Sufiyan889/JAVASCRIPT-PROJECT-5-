// CHAPTER 26-30
// ANSWER 1
var user1 = prompt("GIVE ANY POSITIVE NUMBER IN DECIMALS");
var round = Math.round(user1);
var floor = Math.floor(user1);
var ceil = Math.ceil(user1);
document.write("NUMBER: " +user1,"<br>","ROUND OFF VALUE: "+round,"<br>","FLOOR VALUE: "+floor,"<br>","CEIL VALUE: "+ceil,"<br><br>")
// ANSWER 2
var user2 = prompt("GIVE ANY NEGATIVE NUMBER IN DECIMALS");
var round2 = Math.round(user2);
var floor2 = Math.floor(user2);
var ceil2 = Math.ceil(user2);
document.write("NUMBER: " +user2,"<br>","ROUND OFF VALUE: "+round2,"<br>","FLOOR VALUE: "+floor2,"<br>","CEIL VALUE: "+ceil2,"<br><br>")
// ANSWER 3
var user3 = prompt("WRITE ANY VALUE YOU WANT TO MAKE ABSOLUTE");
var abs = Math.abs(user3);
document.write("THE ABSOLUTE VALUE OF "+user3+" IS "+abs,"<br><br>")
// ANSWER 4
var dice = Math.round(Math.random()*6);
document.write("DICE: "+dice,"<br><br><br>")
// ANSWER 5
var coinHeading = "<h1>HEADS OR TAILS ?</h1>";
var coin1 = Math.round(Math.random()*2)
document.write(coinHeading,"<br><br>");
if(coin1===1){
    document.write("HEADS WON")
}
else{
    document.write("TAILS WON <br><br>")
}
// ANSWER 6
var random2 = Math.round(Math.random()*100);
document.write("THE RANDOM NUMBER BETWEEN 1-100 IS: "+random2,"<br><br>")
// ANSWER 7
var input1 = prompt("TELL YOUR WEIGHT IN KG");
document.write("THE WEIGHT OF USER IS: "+input1,"<br><br><br>")
// ANSWER 8
var input2 = prompt("GUESS THE NUMBER IT IS BETWEEN 1-10");
var randomSecret = Math.round(Math.random()*10);
if(input2===randomSecret){
  alert("CONGRATS YOU WON")
}
else{
    alert("TRY AGAIN")
}