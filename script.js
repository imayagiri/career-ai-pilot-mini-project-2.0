const careerData = {
    "AI Engineer": {
        icon:"🤖",
        skills:["Python","Machine Learning","TensorFlow","SQL"]
    },
    "Data Scientist": {
        icon:"📊",
        skills:["Python","SQL","Statistics","Machine Learning"]
    },
    "Frontend Developer": {
        icon:"💻",
        skills:["HTML","CSS","JavaScript","React"]
    },
    "Backend Developer": {
        icon:"⚙️",
        skills:["Java","Python","SQL","REST API"]
    },
    "Cloud Engineer": {
        icon:"☁️",
        skills:["AWS","Docker","Linux","Networking"]
    },
    "Cybersecurity Analyst": {
        icon:"🔐",
        skills:["Linux","Networking","Security","Python"]
    },
    "UI/UX Designer": {
        icon:"🎨",
        skills:["Figma","Design","Creativity","Prototyping"]
    },
    "Mobile Developer": {
        icon:"📱",
        skills:["Java","Kotlin","UI Design","Programming"]
    }
};

const allSkills = [
    "HTML","CSS","JavaScript","Python","Java",
    "React","SQL","Machine Learning","TensorFlow",
    "AWS","Docker","Linux","Networking","REST API",
    "Statistics","Security","Figma","Design",
    "Creativity","Prototyping","Kotlin","Programming"
];

let selectedSkills = new Set([
    "HTML","CSS","JavaScript","Python"
]);

// EXPLORE BUTTON

document.getElementById("explore").onclick=()=>{
    document.getElementById("matcher").scrollIntoView({
        behavior:"smooth"
    });
};

// CAREER CARDS

function showCareers(){

    const grid=document.getElementById("careerGrid");

    grid.innerHTML="";

    Object.entries(careerData).forEach(([name,data])=>{

        grid.innerHTML+=`
            <div class="career-card">
                <div class="emoji">${data.icon}</div>
                <h3>${name}</h3>
                <p>Explore this career and learn the skills needed to build your future.</p>
                <button onclick="showCareerSkills('${name}')">
                    Explore Skills →
                </button>
            </div>
        `;

    });

}

function showCareerSkills(name){

    const data=careerData[name];

    alert(
        name+"\n\nRequired Skills:\n"+
        data.skills.join(", ")
    );

}

// SKILL SELECTOR

function renderSkills(){

    const container=document.getElementById("skills");

    container.innerHTML="";

    allSkills.forEach(skill=>{

        const button=document.createElement("button");

        button.className="skill";

        if(selectedSkills.has(skill)){
            button.classList.add("active");
        }

        button.textContent=skill;

        button.onclick=()=>{

            if(selectedSkills.has(skill)){
                selectedSkills.delete(skill);
            }else{
                selectedSkills.add(skill);
            }

            renderSkills();

        };

        container.appendChild(button);

    });

}

// CAREER MATCHING

function findMatch(){

    const results=document.getElementById("results");

    if(selectedSkills.size===0){
        results.textContent="Please select some skills first.";
        return;
    }

    let matches=[];

    Object.entries(careerData).forEach(([name,data])=>{

        const matched=data.skills.filter(skill=>
            selectedSkills.has(skill)
        );

        const percentage=Math.round(
            matched.length/data.skills.length*100
        );

        if(percentage>0){

            matches.push({
                name,
                percentage,
                matched
            });

        }

    });

    matches.sort((a,b)=>b.percentage-a.percentage);

    results.innerHTML="";

    if(matches.length===0){
        results.textContent="No matching careers found.";
        return;
    }

    matches.forEach(match=>{

        results.innerHTML+=`
            <div class="match-result">
                <b>${match.name}</b>
                <span>${match.percentage}% Match</span>
                <p style="color:#a0a4bb;font-size:11px">
                    Skills: ${match.matched.join(", ")}
                </p>
            </div>
        `;

    });

}

showCareers();
renderSkills();