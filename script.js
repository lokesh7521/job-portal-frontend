const jobs = [
    {
        role: "Front-End Developer Intern",
        company: "TechSoft",
        location: "Remote"
    },
    {
        role: "Web Developer Intern",
        company: "CodeHub",
        location: "Delhi"
    },
    {
        role: "JavaScript Intern",
        company: "DevWorks",
        location: "Remote"
    }
];

const jobList = document.getElementById("job-list");
const searchInput = document.getElementById("search");

function displayJobs(jobArray) {
    jobList.innerHTML = "";

    jobArray.forEach(job => {
        const div = document.createElement("div");
        div.className = "job";

        div.innerHTML = `
            <h3>${job.role}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <a href="apply.html">Apply Now</a>
        `;

        jobList.appendChild(div);
    });
}

displayJobs(jobs);

searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    const filteredJobs = jobs.filter(job =>
        job.role.toLowerCase().includes(value)
    );
    displayJobs(filteredJobs);
});


const form = document.getElementById("applyForm");
const message = document.getElementById("message");

if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        message.innerText = "Application submitted successfully!";
        message.style.color = "green";
        form.reset();
    });
}
