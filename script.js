let rotation = 0;

function flipCoin() {
  let coin = document.getElementById("coin");

  let flip;
  if (Math.random() < 0.5) {
    flip = 180;  
  } else {
    flip = 360;   
  }
  

  rotation += flip + 720;
  coin.style.transform = `rotateY(${rotation}deg)`;
}
