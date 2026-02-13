const form = document.getElementById("form");
const output = document.getElementById("output");
const welcome = document.getElementById("welcome");

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value;
  const birth = document.getElementById("birth").value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const message = document.getElementById("msg").value;

  const time = new Date().toLocaleString();

  output.innerHTML = `
    <h4>Hasil Input</h4>
    <p><strong>Waktu:</strong> ${time}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${birth}</p>
    <p><strong>Gender:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;

  welcome.innerText = `Hi ${name}, Welcome To Our Website`;
});

function scrollToMessage(){
  document.getElementById("messageSection").scrollIntoView({
    behavior: "smooth"
  });
}
