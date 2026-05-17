let experienceCount = 0;

// ADD EXTRA EXPERIENCE
function addExperience() {
  experienceCount++;

  document.getElementById("extraExperience").innerHTML += `
    <div>
      <input id="company${experienceCount}" placeholder="Company Name">
      <input id="jobTitle${experienceCount}" placeholder="Job Title">
      <textarea id="duties${experienceCount}" placeholder="Job Duties"></textarea>
    </div>
  `;
}

// MAIN FUNCTION
function generateResume() {

  let photoFile = document.getElementById("photo").files[0];
  let photoURL = "";

  if (photoFile) {
    photoURL = URL.createObjectURL(photoFile);
  }

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let skills = document.getElementById("skills").value;
  let template = document.getElementById("template").value;

  let college = document.getElementById("college").value;
  let degree = document.getElementById("degree").value;
  let eduStart = document.getElementById("eduStart").value;
  let eduEnd = document.getElementById("eduEnd").value;
  let projects = document.getElementById("projects").value;

  let company = document.getElementById("company").value;
  let jobTitle = document.getElementById("jobTitle").value;
  let jobStart = document.getElementById("jobStart").value;
  let jobEnd = document.getElementById("jobEnd").value;
  let duties = document.getElementById("duties").value;

  let skillsArray = skills.split(/,|\n|\s+/).map(s => s.trim()).filter(Boolean);

  document.getElementById("output").innerHTML = `
    <div id="resumeContent" class="resume-box ${template}">

      <div class="left-side">

        ${photoURL ? `<img src="${photoURL}" class="profile-pic">` : ""}

        <h1 class="name">${name}</h1>

        <h3>Contact</h3>
        <p>${email}</p>
        <p>${phone}</p>

        <h3>Skills</h3>
        <ul>
          ${skillsArray.map(s => `<li>${s}</li>`).join("")}
        </ul>

      </div>

      <div class="right-side">

        <h3>Experience</h3>

        <div class="job">
          <h2>${company}</h2>
          <h4>${jobTitle}</h4>
          <p>${jobStart} - ${jobEnd}</p>

          <ul>
            ${duties.split("\n").map(d => `<li>${d}</li>`).join("")}
          </ul>
        </div>

        <h3>Education</h3>

        <div class="edu">
          <h2>${college}</h2>
          <h4>${degree}</h4>
          <p>${eduStart} - ${eduEnd}</p>

          <ul>
            ${projects.split("\n").map(p => `<li>${p}</li>`).join("")}
          </ul>
        </div>

      </div>

    </div>

    <button onclick="downloadPDF()">Download PDF</button>

    <div style="margin-top:20px; padding:18px; border-radius:12px; text-align:center; background:#f8f9fa; border:1px solid #ddd;">

  <h3>🚀 Improve Your Job Chances</h3>
  <p>Top tools used by job seekers:</p>
<a href="https://www.amazon.com/dp/B0GTF4BXVS?tag=myresume09-20" target="_blank">
  <button style="margin:5px;">📚 Amazon Resume Book</button>
</a>
  <a href="YOUR_UDMY_LINK" target="_blank">
    <button style="margin:5px;">📘 Resume Writing Course</button>
  </a>

  <a href="YOUR_COURSERA_LINK" target="_blank">
    <button style="margin:5px;">🎯 Interview Skills Course</button>
  </a>

  <a href="YOUR_CANVA_LINK" target="_blank">
    <button style="margin:5px;">🎨 Design Better Resume</button>
  </a>

</div>
  `;
}

function downloadPDF() {

  const element = document.getElementById("resumeContent");

  if (!element) {
    alert("Resume not found");
    return;
  }

  // FORCE stable rendering
  const opt = {
    margin: 0.5,
    filename: "My_Resume.pdf",
    image: {
      type: "jpeg",
      quality: 1
    },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      scrollY: 0
    },
    jsPDF: {
      unit: "in",
      format: "a4",
      orientation: "portrait"
    }
  };

  // ensure DOM is fully rendered
  setTimeout(() => {
    html2pdf()
      .set(opt)
      .from(element)
      .save();
  }, 500);
  }