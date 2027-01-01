// chapter no : 38 to 42

//  Quesion no: 1
// Answer no: 1

// var a = Number(prompt("Enter your number"));
// var b = Number(prompt("power number"));

// function power(a,b) {
//   console.log(a ** b);
  
  
// }
// power(a,b)


// //  Quesion no: 2
// // Answer no: 2

// var years = Number(prompt("enter a year"));

// function cheakYears(years) {
//   if (years % 400 === 0) {
//     console.log("leap year");
    
//   }else if (years % 100 === 0) {
//     console.log("not leap year");
    
//   }else if (years % 4 === 0) {
//     console.log("leap yaer");
    
//   } else {
//     console.log("not leap year");
//   }
// }

// cheakYears(years)

//  Quesion no: 3
// Answer no: 3
//  function index(word,char) {
//   for(var i = 0; i < word.length; i++){
//     if (word[i] === char) {
//       return i;      
      
//     }
//   console.log(i);

//   }
//   return -1;
//  }

//  index("pakistan" , "i");

//  Quesion no: 4
// Answer no: 4

// function removeVowels(sen) {
//   var result = "";

//   for (let i = 0; i < sen.length; i++) {
    
//     if (
//       sen[i] !== "a" &&
//       sen[i] !== "e" &&
//       sen[i] !== "i" &&
//       sen[i] !== "o" &&
//       sen[i] !== "u"

//     ) {
//       result += sen[i];
//     }
    
//   }
  
//   return result;
// }

// var user = prompt("enter your sentence")
// console.log(removeVowels(user));

// //  Quesion no: 5
// // Answer no: 5

// var huors = Number(prompt("Enter your working time"));

// function timingCheack(huors) {

//   if (huors > 40) {

//     var overTime = huors - 40;
//     var payment = overTime * 12;

//     console.log("over time working ki payment rs:" + payment);    
    
//   }else{
//     console.log("no over time ");
    
//   }
  
// }

// timingCheack(huors)


// question no :3
// sirf js ka code ha baqi sara is sawal ka code indexedDB.html main ha...

function deletRow(button){
    button.parentElement.parentElement.remove()
}


// question no :4
// sirf js ka code ha baqi sara is sawal ka code indexedDB.html main ha...

var counter = 0;

function increase() {
  
    counter++
    console.log(counter);
    

}

function decrease() {
  
    counter--
    console.log(counter);
    

}