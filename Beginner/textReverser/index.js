var myText = document.getElementById("text");
var reverse = document.getElementById("reverseText");
var btn = document.getElementById("btn");

btn.onclick = function(){
    // console.log('hi');
    var myNewText = myText.value.split('');
    // console.log(myNewText);
    var theNewText = myNewText.reverse('');
    // console.log(theNewText);
    var myTheNewText = theNewText.join('');
    reverse.innerText = myTheNewText;
};