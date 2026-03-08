const butterfly = document.getElementById("butterfly")

const canvas = document.getElementById("particles")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles = []

function createParticle(x,y){
particles.push({
x:x,
y:y,
size:Math.random()*3+1,
alpha:1,
})
}

function updateParticles(){
ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach((p,i)=>{

p.alpha -= 0.01

ctx.fillStyle = "rgba(255,255,255,"+p.alpha+")"

ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fill()

if(p.alpha<=0){
particles.splice(i,1)
}
})
}

let t=0

function animate(){

t += 0.01

let x = window.innerWidth/2 + Math.cos(t)*300
let y = window.innerHeight/2 + Math.sin(t*1.5)*200

butterfly.style.left = x+"px"
butterfly.style.top = y+"px"

createParticle(x,y)

updateParticles()

requestAnimationFrame(animate)
}

animate()
