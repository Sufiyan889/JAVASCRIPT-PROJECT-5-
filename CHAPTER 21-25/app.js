// CHAPTER 21-25
// ANSWER 1
var userinput1 = prompt("WRITE YOUR FIRST NAME").toLocaleUpperCase();
var userinput2 = prompt("WRITE YOUR LAST NAME").toLocaleUpperCase();
alert("WELCOME " + userinput1+" "+userinput2);
// ANSWER 2
var userInputmobile = prompt("WRITE YOUR FAV MOBILE").toLocaleUpperCase();
document.write("YOUR FAV MOBILE IS: "+userInputmobile,"<br> YOUR STRING LENGHT IS: "+userInputmobile.length,"<br><br>")
// ANSWER 3
var string = "String: PAKISTANI";
document.write(string,"<br>","INDEX OF N: " + string.indexOf("N"),"<br><br>")
// ANSWER 4
var string2 = "String: HELLO WORLD";
document.write(string2,"<br>","INDEX OF L: " + string2.lastIndexOf("L"),"<br><br>")
// ANSWER 5
var string3 ="PAKISTANI";
var index1 = string3[3];
document.write("STRING: "+ string3,"<br>","CHARACTER AT INDEX 3: "+ index1,"<br><br>")
// ANSWER 7
var city1 = "HYDERABAD";
var replace1 = city1.replace("HYDER", "ISLAM");
document.write("CITY: "+ city1,"<br>","AFTER REPLACEMENT: "+replace1,"<br><br>")
// ANSWER 8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var replace2 = message.replaceAll("and", "&");
document.write("THE MESSAGE BEFORE: "+message,"<br>","THE MESSAGE AFTER REPLACEMNT: "+replace2,"<br><br>")
// ANSWER 9
var changing = 472;
var changestring = typeof changing.toString();
var changing1 = "472";
var changenum = typeof +changing;
document.write("VALUE: "+changing,"<br>","TYPE: "+ changestring,"<br>","VALUE: "+changing1,"<br>","TYPE: "+ changenum,"<br><br>")
// ANSWER 10
var userinput3 = prompt("WRITE ANYTHING IS LOWERCASE LETTER").toLocaleUpperCase();
var smallHeading = "LOWERCASE: --";
var Capital = "UPPERCASE: "+userinput3;
document.write(smallHeading,"<br>",Capital,"<br><br><br>")
// ANSWER 12
var num2 = 35.36;
var result = num2.toString().replace(".","");
document.write("NUMBER: "+num2,"<br>","RESULT: "+result,"<br><br>")
// ANSWER 13
var userinput4 = prompt("WRITE DOWN YOUR USERNAME");
if(userinput4=== "@" || userinput4=== "." || userinput4=== "," || userinput4=== "!"){
 alert("ENTER A VALID USERNAME")
}
else{
    alert("CORRECT")
}
// ANSWER 14
var userinput5 = prompt("WELCOME TO ABC BAKERY. WHAT DO YOU WANT TO ORDER").toLocaleUpperCase();
var A = ["CAKE","APPLE PIE","COOKIE","CHIPS","PATTIES"];
if(userinput5===A[0] || userinput5===A[1] || userinput5===A[2] || userinput5===A[3 || userinput5===A[4]]){
  alert("THANK YOU FOR ORDER..YOUR ORDER HAS BEEN PLACED AND INSHALLAH IT WILL DELIVERED IN 15 TO 20 MINUTES")
}
else{
    alert("SORRY1 WE ARE OUT OF STOCK RIGHT NOW") 
}