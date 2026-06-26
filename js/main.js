let scrollbtn = document.getElementById("btnscroll")

scrollbtn.style.cursor = "pointer"
window.onscroll = ()=>{
    if(scrollY >= 700){
    scrollbtn.style.opacity ="1";
    scrollbtn.style.visibility = "visible"
    }else{
     scrollbtn.style.opacity ="0";
    scrollbtn.style.visibility = "hidden"    
    }
}

scrollbtn.onclick = function (){
    window.scrollTo({
        top:0 ,
       behavior :"smooth"
        
    })
}

//other link 

let other = document.getElementById("other")
let mega = document.getElementById("mega")

other.onclick = function (e) {
  e.preventDefault(); // يمنع الانتقال لرابط فارغ #
  mega.classList.toggle("show"); // يضيف أو يشيل الكلاس show
};
// other.onblur  =function(e){
//      mega.classList.remove("show"); /// هنا عتن البلر يعني اضغط في اي مكان اخر يحذف الكاس
// }

let li = document.querySelectorAll(".img ul li");

li.forEach(i => {
  i.onclick = function() {
    // شيل الكلاس sama من العنصر الحالي
    document.querySelector("li.sama").classList.remove("sama");
    i.classList.add("sama");

    // شيل الكلاس activ من البوكس الحالي (اللي ظاهر)
    let current = document.querySelector(".boxs .box.activ");
    if (current) current.classList.remove("activ");

    // ضيف الكلاس activ للبوكس المرتبط بالـ li
    let tap = i.getAttribute("data-men");
    document.querySelector(tap).classList.add("activ");
  };
});

//counter*******************************************************
let sectionskils = document.getElementById("skills")
let skilsspans = document.querySelectorAll(".cont-rang span")
let nums = document.querySelectorAll("span.number");
let section = document.getElementById("stats");
let started = false;

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    // 🟣 stats (counter)
    if (entry.target.id === "stats" && entry.isIntersecting) {

      if (!started) {
        nums.forEach((num) => startCount(num));
        started = true;
      }

    }

    // 🔵 skills
    if (entry.target.id === "skills" && entry.isIntersecting) {

      skilsspans.forEach((span) => {
        span.style.width = span.dataset.width;
      });

    }

  });

}, {
  threshold: 0.3
});
observer.observe(section);
observer.observe(sectionskils);

function startCount(e) {
  let target = Number(e.dataset.num);

  let counter = setInterval(() => {
    let current = Number(e.textContent);
    e.textContent = current + 1;

    if (current + 1 === target) {
      clearInterval(counter);
    }
  }, 20);
}
// *******************************************************conter gold
// satrtCount(document.querySelectorAll("span.number")[0])

// /skilss progrres


// let sectionskils = document.getElementById("skills")
// let skilsspans = document.querySelectorAll(".cont-rang span")



// window.onscroll = function(){
// if(window.scrollY >= sectionskils.offsetTop -300){
//      skilsspans.forEach((span)=>{
//       span.style.width = span.dataset.width;
//      })
// }
// }


///skilss progrres


// date count  event section



