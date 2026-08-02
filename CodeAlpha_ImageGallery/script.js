// ============================
// Images Data
// ============================


let images = [

"images/image1.jpg",
"images/image2.jpg",
"images/image3.jpg",
"images/image4.jpg"

];


let currentIndex = 0;



// Uploaded Images Storage

let uploadedImages =
JSON.parse(localStorage.getItem("uploadedImages")) || [];



// Favorites Storage

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];






// ============================
// Page Load
// ============================


window.onload = function(){



// Original image likes load


document.querySelectorAll(".card")
.forEach(function(card){


let img =
card.getAttribute("data-image");



let button =
card.querySelector("button");



let count =
button.querySelector("span");



if(favorites[img]){

count.innerHTML = favorites[img];

}



});





// Load uploaded images


uploadedImages.forEach(function(item){


createUploadedCard(item);


images.push(item.image);


});



};









// ============================
// Lightbox
// ============================


function openLightbox(index){



currentIndex = index;



document.getElementById("lightbox-img").src =
images[currentIndex];



document.getElementById("lightbox").style.display =
"flex";



}




function closeLightbox(){


document.getElementById("lightbox").style.display =
"none";


}






function nextImage(){



currentIndex++;



if(currentIndex >= images.length){


currentIndex = 0;


}




document.getElementById("lightbox-img").src =
images[currentIndex];



}







function previousImage(){



currentIndex--;



if(currentIndex < 0){


currentIndex = images.length - 1;


}




document.getElementById("lightbox-img").src =
images[currentIndex];



}









// ============================
// Upload Image
// ============================


function uploadImage(){



let file =
document.getElementById("imageUpload").files[0];



let title =
document.getElementById("imageTitle").value;



let caption =
document.getElementById("imageCaption").value;





if(!file){


alert("Please select image");


return;


}






let reader = new FileReader();





reader.onload = function(event){



let newImage = {


image:event.target.result,


title:title || "Untitled Image",


caption:caption || "No Caption"



};







uploadedImages.push(newImage);





localStorage.setItem(

"uploadedImages",

JSON.stringify(uploadedImages)

);







images.push(newImage.image);





createUploadedCard(newImage);







};





reader.readAsDataURL(file);



}








// ============================
// Create Uploaded Card
// ============================


function createUploadedCard(item){



let gallery =
document.getElementById("gallery");



let card =
document.createElement("div");



card.className="card uploaded";



card.setAttribute(
"data-image",
item.image
);





card.innerHTML = `



<img 
src="${item.image}"
class="gallery-img"
onclick="openUploadedLightbox('${item.image}')">





<h3 class="title">

${item.title}

</h3>





<p class="caption">

${item.caption}

</p>





<button onclick="favoriteImage(this)">

❤️ <span>0</span>

</button>





<a href="${item.image}" download>


<button>

📥 Download

</button>


</a>





<button onclick="editUploaded(this)">

✏️ Edit

</button>





<button onclick="deleteUploaded(this,'${item.image}')">

🗑 Delete

</button>




`;





gallery.appendChild(card);





// load saved like count


let button =
card.querySelector("button");



let count =
button.querySelector("span");



if(favorites[item.image]){


count.innerHTML =
favorites[item.image];


}



}









function openUploadedLightbox(src){



let index =
images.indexOf(src);



if(index !== -1){


currentIndex=index;


}



document.getElementById("lightbox-img").src =
src;



document.getElementById("lightbox").style.display =
"flex";



}
// ============================
// Favorite System
// ============================


function favoriteImage(button){



let card =
button.parentElement;



let image =
card.getAttribute("data-image");



if(!favorites[image]){


favorites[image]=1;


}

else{


favorites[image]++;


}



let count =
button.querySelector("span");



count.innerHTML =
favorites[image];





localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);



}








// ============================
// Edit Uploaded Image
// ============================


function editUploaded(button){



let card =
button.parentElement;



let image =
card.getAttribute("data-image");



let title =
card.querySelector(".title");



let caption =
card.querySelector(".caption");






let newTitle =
prompt(

"Edit Title",

title.innerHTML

);





let newCaption =
prompt(

"Edit Caption",

caption.innerHTML

);






if(newTitle){


title.innerHTML = newTitle;


}



if(newCaption){


caption.innerHTML = newCaption;


}








uploadedImages =
uploadedImages.map(function(item){



if(item.image === image){



item.title =
newTitle || item.title;



item.caption =
newCaption || item.caption;



}



return item;



});






localStorage.setItem(

"uploadedImages",

JSON.stringify(uploadedImages)

);



}










// ============================
// Delete Uploaded Image
// ============================


function deleteUploaded(button,image){



let card =
button.parentElement;



card.remove();






uploadedImages =
uploadedImages.filter(function(item){



return item.image !== image;



});






localStorage.setItem(

"uploadedImages",

JSON.stringify(uploadedImages)

);







images =
images.filter(function(img){



return img !== image;



});





}











// ============================
// Edit Original Images
// ============================


function editCard(button){



let card =
button.parentElement;



let title =
card.querySelector(".title");



let caption =
card.querySelector(".caption");






let newTitle =
prompt(

"Edit Title",

title.innerHTML

);






let newCaption =
prompt(

"Edit Caption",

caption.innerHTML

);







if(newTitle){


title.innerHTML=newTitle;


}





if(newCaption){


caption.innerHTML=newCaption;


}



}











// ============================
// Delete Original Images
// ============================


function deleteCard(button){



let card =
button.parentElement;



let image =
card.getAttribute("data-image");





card.remove();





images =
images.filter(function(img){



return img !== image;



});





}











// ============================
// Search Images
// ============================


function searchImages(){



let value =
document.getElementById("searchInput")
.value
.toLowerCase();





let cards =
document.querySelectorAll(".card");





cards.forEach(function(card){





if(card.innerText.toLowerCase()
.includes(value)){



card.style.display="block";



}

else{



card.style.display="none";



}




});



}









// ============================
// Category Filter
// ============================


function filterImages(category){



let cards =
document.querySelectorAll(".card");





cards.forEach(function(card){





if(category === "all" || 
card.classList.contains(category)){



card.style.display="block";



}

else{


card.style.display="none";


}




});



}









// ============================
// Dark Mode
// ============================


function toggleDarkMode(){



document.body.classList.toggle("dark");



}