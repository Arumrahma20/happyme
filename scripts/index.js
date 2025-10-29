// index.js
const totalButtons = 4; // lebih banyak biar lebih menantang
const correctIndex = Math.floor(Math.random() * totalButtons);
const buttonGrid = document.getElementById("buttonGrid");

// Efek suara opsional (kalau mau tambahkan file audio)
const successSound = new Audio("./music/success.mp3");
const failSound = new Audio("./music/fail.mp3");

for (let i = 0; i < totalButtons; i++) {
  const btn = document.createElement("button");
  btn.classList.add("fake-btn");
  btn.textContent = "😁";

  btn.addEventListener("click", function () {
    if (i === correctIndex) {
      btn.classList.add("correct");
      successSound.play();
      Swal.fire({
        icon: "success",
        title: "You found it! 🎉",
        text: "Kamu berhasil menemukan kado rahasia menuju kejutan ulang tahun Irvandy!",
        showConfirmButton: false,
        timer: 2200,
        background: '#f9f9f9',
      }).then(() => {
        window.location.href = "birthday.html";
      });
    } else {
      btn.classList.add("shake");
      failSound.play();
      Swal.fire({
        icon: "error",
        title: "Nope 😅",
        text: "Itu bukan kadonya. Coba lagi ya!",
        confirmButtonColor: "#6c63ff"
      });
      setTimeout(() => btn.classList.remove("shake"), 500);
    }
  });

  buttonGrid.appendChild(btn);
}
