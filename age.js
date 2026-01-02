let username=prompt("Enter your name:");
let age=Number(prompt("Enter your age:"));
switch (true)
    {
    case age >= 13 && age < 18:
        alert("They are teenagers and Not eligible to vote");
        break;
    case age >= 18 && age < 60:
        alert("Eligible to vote");
        break;
    case age >= 60:
        alert("They are senior citizens and Not eligible to vote");
        break;
    default:
        alert("They are children and Not eligible to vote");
        break;  
    }