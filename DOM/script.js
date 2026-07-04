let welcome = document.getElementById("welcome");
let attendance = document.getElementById("attendance");

let changeBtn = document.getElementById("changeName");
let attendanceBtn = document.getElementById("showAttendance");
let darkBtn = document.getElementById("darkMode");
let likeBtn = document.getElementById("likeCourse");

// Change Name
changeBtn.onclick = function () {
  welcome.innerHTML = "Welcome Shikha👋";
};

// Show Attendance
attendanceBtn.onclick = function () {
  attendance.classList.toggle("hide");
};

// Dark Mode
darkBtn.onclick = function () {
  document.body.classList.toggle("dark");
};

// Like Course
likeBtn.onclick = function () {
  likeBtn.classList.toggle("liked");

  if (likeBtn.classList.contains("liked")) {
    likeBtn.innerHTML = "❤️ Liked";
  } else {
    likeBtn.innerHTML = "❤️ Like Course";
  }
};
