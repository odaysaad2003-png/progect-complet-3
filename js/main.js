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

