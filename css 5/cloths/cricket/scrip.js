function submitForm(event){
  event.preventDefault();
  let name=document.getElementById("name").value;
  let age=document.getElementById("age").value;
  let role=document.getElementById("role").value;
  document.getElementById("result").innerText="Thank you "+name+"! Age: "+age+", Role: "+role+". Welcome to Alpha Thunders ⚡";
  alert("Form submitted successfully! Welcome "+name);
}
function showLogo(){alert("ALPHA THUNDERS XI ⚡");}
function showKit(){alert("Alpha Thunders XI - FARHAN 56 ⚡");}