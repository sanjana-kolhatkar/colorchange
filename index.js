let colorChangeEl= document.getElementById("colorChange");

let colorArr= ["pink","red","yellow", "green","white","black","blue","gray","navy"];

function colorChange(){

    let randomNum  =Math.ceil(Math.random()*colorArr.length);
    console.log(colorArr[randomNum-1]);

    colorChangeEl.style.backgroundColor=colorArr[randomNum-1];

}