/* Exercise 9.1 - Basic DOM Selection */
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// Đổi tiêu đề trang
var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";

// Lấy innerHTML và innerText của #first
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// Lấy thuộc tính class
msg.value = "My class is " + msg.getAttribute("class");

// Chọn theo tag name: textarea và span
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

elem = document.getElementsByTagName("span");
for (var i = 0; i < elem.length; i++) {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

// Chọn theo class name: count-number
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (var i = 0; i < counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

// querySelector và querySelectorAll
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

ps = document.querySelectorAll("#first p");
for (var i = 0; i < ps.length; i++) {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}

// Đổi class thành hidden và đổi màu nền #features
document.getElementById("msgArea").setAttribute("class", "hidden");
document.getElementById("features").style.backgroundColor = "green";
