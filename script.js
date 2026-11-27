const PROJECTS = [
  {
    id: "aurelis",
    title: "AURELIS — Final Luxury Headphone TVC",
    description: "High-contrast commercial edit showcasing luxury audio aesthetics, rhythm, and polish.",
    file: "videosaurelis_tvc.mp4.mp4"
  },
  {
    id: "travel",
    title: "Travel Project",
    description: "Atmospheric travel cut with smooth pacing, storytelling flow, and social-ready framing.",
    file: "videostravel-project.mp4.mp4"
  },
  {
    id: "beyond",
    title: "BEYOND THE GRID",
    description: "Bold motion and AI-assisted visual sequences built for high retention.",
    file: "videosbeyond-the-grid.mp4.mp4"
  },
  {
    id: "motivational",
    title: "Motivational Video Project",
    description: "High-impact pacing, punchy captions, and momentum-building cuts.",
    file: "BECOME THE PROOF — cinematic template cut (online-video-cutter.com).mp4"
  }
];

function renderProjects() {
  const grid = document.getElementById("video-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((project) => {
    const encodedPath = encodeURI(project.file);

    return `
      <article id="${project.id}" class="video-card">
        <div class="video-frame">
          <video controls preload="metadata" playsinline>
            <source src="${encodedPath}" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div class="video-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
      </article>
    `;
  }).join("");
}

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

renderProjects();