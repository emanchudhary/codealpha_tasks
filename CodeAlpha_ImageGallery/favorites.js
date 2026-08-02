let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];



let uploadedImages =
JSON.parse(localStorage.getItem("uploadedImages")) || [];




let gallery =
document.getElementById("favoriteGallery");





let allImages = [

{
image:"images/image1.jpg",
title:"Beautiful Nature"
},

{
image:"images/image2.jpg",
title:"Wild Animals"
},

{
image:"images/image3.jpg",
title:"City Life"
},

{
image:"images/image4.jpg",
title:"Mountain View"
}


];




// Add uploaded images

uploadedImages.forEach(function(item){


allImages.push({

image:item.image,

title:item.title


});


});







allImages.forEach(function(item){



if(favorites[item.image]){



let card =
document.createElement("div");



card.className="card";



card.innerHTML=`


<img 
src="${item.image}"
class="gallery-img">


<h3>

${item.title}

</h3>



<p>

❤️ Likes: ${favorites[item.image]}

</p>




<a href="${item.image}" download>

<button>

📥 Download

</button>


</a>



`;



gallery.appendChild(card);



}



});






if(gallery.innerHTML===""){


gallery.innerHTML=

"<h2>No Favorite Images Yet ❤️</h2>";


}