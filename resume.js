let name = "Markwae Taylor";
let education = "University";
let experience = "student, Esports";
let skills = ["reading", "gaming"];


// Update the page with the variables
document.getElementById("name").textContent = name;
document.getElementById("education").textContent = "Education: " + education;
document.getElementById("experience").textContent = "Experience: " + experience;


// Dynamically create skills list
let skillsList = document.createElement("ul");
skills.forEach(skill => {
let li = document.createElement("li");
li.textContent = skill;
skillsList.appendChild(li);
});
document.getElementById("skills-container").appendChild(skillsList);


// Button function
function showFunFact() {
alert("Fun Fact: I enjoy competing in Esports and learning new skills!");
}
