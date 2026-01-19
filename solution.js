document.getElementById("task1").innerText = "Updated text";
document.getElementById("task2").innerHTML = "<button>Submit</button>";
document.body.style.backgroundColor = "#232323";

document.querySelectorAll(".item").forEach(item => {
  item.style.border = "1px solid white";
});

document.getElementById("task5").href = "https://www.springboard.com/";
document.getElementById("task6").value = "DOM Master";
document.getElementById("task7").classList.add("new-class");

const btn = document.createElement("button");
btn.textContent = "New Button";
document.getElementById("task8").appendChild(btn);

document.getElementById("task9").remove();
