document.getElementById('feedbackForm').addEventListener('submit', function(event) {
  event.preventDefault();  

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const feedback = document.getElementById('feedback').value.trim();
  const message = document.getElementById('message');

  if (name === "" || email === "" || feedback === "") {
    message.textContent = "Please fill in all fields.";
    message.style.color = "red";
  } else {
    message.textContent = `Thank you, ${name}! Your feedback has been received.`;
    message.style.color = "green";

    document.getElementById('name').value = "";
    document.getElementById('email').value = "";
    document.getElementById('feedback').value = "";
  }
});

let day;
switch (new Date().getDay()) { 
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturtday";
    break;
}
document.getElementById("message").innerHTML = "Today is " + day;

