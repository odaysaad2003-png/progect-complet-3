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

let nums = document.querySelectorAll("span.number")

let section = document.getElementById("stats")
let started = false




window.onscroll = function(){
  if(window.scrollY >= section.offsetTop){
    if(!started){
      nums.forEach((num)=> satrtCount(num))
    }
    started = true
  }
}

function satrtCount(e){

  let num = e.dataset.num
 let counter = setInterval(()=>{
e.textContent++ ;
if(e.textContent === num){
  clearInterval(counter)
}
 } ,2000/num )

}
// *******************************************************conter gold
// satrtCount(document.querySelectorAll("span.number")[0])