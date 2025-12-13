const container = document.querySelector(".container")
const numParticles = 20; // might turn this into a slider

for( let i = 0; i < numParticles; i++) {
    const particle = document.createElement("div");
    particle.setAttribute("class", "particle")
    container.appendChild(particle)
}