function setup() {
  createCanvas(400, 400,WEBGL)
  angleMode(DEGREES)
}

function draw() {
  background(30)//couleur
 

  
  rotateX(60) //incline tout
  noFill()//remplit que les contours
  stroke(255)//trait blanc
  
  for(var i = 0;i<60;i++){//nombre de cercles (60)  de plus en plus grand
    beginShape()
    for (var j = 0; j<360;j+=10){ // propriété des cercles
      var rad = i*10 // crée le décalage
      var x = rad * cos(j)
      var y = rad * sin(j) //permet d'animer avec sin()
      var z = sin(frameCount * 2 + i*10)*50 //anime dans les temps
      
      vertex(x,y,z)
    } 
    endShape(CLOSE)
  }
}
