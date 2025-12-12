 function toggleReadMore() {
    var moreText = document.getElementById("moreText");
    var btn = document.getElementById("readMoreBtn");

    if (moreText.style.display === "none" || moreText.style.display === "") {
      moreText.style.display = "block";
      btn.innerHTML = "Read Less";
    } else {
      moreText.style.display = "none";
      btn.innerHTML = "Read More";
    }
  }
let menu=document.getElementById("menu-icon");
let navbar=document.querySelector(".navbar");

menu.onclick=()=>{
  menu.classList.toggle("bx-x");
  navbar.classList.toggle("active");
}
window.onscroll=()=>{
  menu.classList.remove("bx-x");
  navbar.classList.remove("active");
}
 const typed = new Typed('.multiple-text', {
      strings: ['Frontend Developer', 'Backend Developer', 'Web Developer'],
      typeSpeed: 80,
      backSpeed: 80,
      backDelay: 1200,
      loop: true
    });
    