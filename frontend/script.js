const apiUrl = "http://localhost:5000/api/issues";

async function fetchIssues() {
  const res = await fetch(apiUrl);
  const issues = await res.json();
  const list = document.getElementById("issues-list");
  list.innerHTML = "";

  issues.forEach(issue => {
    const div = document.createElement("div");
    div.className = "bug";
    div.innerHTML = `
      <h3>${issue.title}</h3>
      <p><strong>Project:</strong> ${issue.project}</p>
      <p><strong>Reporter:</strong> ${issue.reporter}</p>
      <p><strong>Status:</strong> <span class="status ${issue.status}">${issue.status}</span></p>
      ${issue.status !== "closed" ? `<button onclick="closeIssue('${issue._id}')">Close Issue</button>` : ""}
    `;
    list.appendChild(div);
  });
}

async function addIssue(e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const project = document.getElementById("project").value;
  const reporter = document.getElementById("reporter").value;
  const status = document.getElementById("status").value;

  await fetch(apiUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, project, reporter, status }),
  });

  e.target.reset();
  fetchIssues();
}

async function closeIssue(id) {
  await fetch(`${apiUrl}/${id}/close`, { method: "PUT" });
  fetchIssues();
}

document.getElementById("bugForm").addEventListener("submit", addIssue);
fetchIssues();
