const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycby6uxWXGutkf1IaId1KO5HwxYOR406Nco2h3j72SBKxVf61olxT8rYIV7z0cpDFcVOUvg/exec";
async function writeGoogleSheet(){
    document.getElementById("outmsg").innerHTML = "";
    
    const data = {
        Title: document.getElementById("title").value,
        URL: document.getElementById("url").value
    };
    const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        mode: "no-cors"  // ✅ Fixes CORS issue
    });

    //const result = 
    
    await response.text();
    document.getElementById("outmsg").innerHTML = "Done";
    document.getElementById("bookmarkForm").reset();
}

//Check https://www.youtube.com/watch?v=N3vnUgjQCGU&pp=ygUPI3N3aW5nYXBwc2NyaXB0


async function fetchData() {
  
  document.getElementById("outmsg").innerHTML = "";

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL); // GET by default
    const text = await response.text();
    const data = JSON.parse(text);

    if (data.status === "success") {
      displayData(data.data);
    } else {
      alert("Error fetching data: " + data.message);
    }
  } catch (err) {
    console.error("Fetch error:", err);
    alert("Error fetching data.");
  }
}

function displayData(rows) {
  let html = "<table><tr><th>Title</th><th>URL</th></tr>";
  for (let i = 1; i < rows.length; i++) {
    html += `<tr><td>${rows[i][0]}</td><td><a href="${rows[i][1]}" target="_blank">${rows[i][1]}</a></td>
    <td><button class= "btn btn-primary btn-lg" onclick="deleteRow(this, '${rows[i][1]}')">Delete</button></td>
    </tr>`;
  }
  html += "</table>";
  document.getElementById("dataDisplay").innerHTML = html;
}

async function deleteRow(btnElement, urlToDelete) {
    // Optional: Ask for confirmation before deleting
    if (!confirm("Are you sure you want to delete this link?")) return;
    btnElement.disabled = true;
    btnElement.textContent = "Deleting...";
  
    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({
          action: "delete",
          url: urlToDelete
        })
      });
  
      const text = await response.text();
      const result = JSON.parse(text);
  
      if (result.status === "deleted") {
        // Remove the entire <tr> row from the HTML table immediately
        const row = btnElement.closest("tr");
        row.remove();
      } else {
        alert("Could not find the URL in the sheet.");
        btnElement.disabled = false;
        btnElement.textContent = "Delete";
      }
    } catch (err) {
      console.error("Delete error:", err);
      alert("Error deleting row.");
      btnElement.disabled = false;
      btnElement.textContent = "Delete";
    }
  }
