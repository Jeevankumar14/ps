function register() {
  const name = document.getElementById("name").value;
  const age =Number(document.getElementById("age").value);
  const gender = document.getElementById("gender") ? document.getElementById("gender").value : "";
 let  steps = parseInt(document.getElementById('steps').value);
  
  const outputDiv = document.getElementById("output");


  outputDiv.innerHTML = "";
  
  
  let challenge = "";


  if (steps < 5000) challenge = "Beginner Challenge";
  else if (steps < 10000) challenge = "Active Challenge";
  else if (steps < 15000) challenge = "Endurance Challenge";
  else challenge = "Athlete Challenge";
        
  
  const table = `
    <table>
      <tr><td><strong>Name</strong></td><td>${name}</td></tr>
      <tr><td><strong>Age</strong></td><td>${age}</td></tr>
      <tr><td><strong>Gender</strong></td><td>${gender}</td></tr>
      <tr><td><strong>Assigned Challenge</strong></td><td>${challenge}</td></tr>
    </table>`;
  
  outputDiv.innerHTML = table;
  document.getElementById("form").reset();
}