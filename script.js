const apiKey="ddbb14f2";



const input=document.getElementById("searchInput");
const clearBtn=document.getElementById("clearBtn");

input.addEventListener("keypress",function(e){
if(e.key==="Enter"){
searchMovie();
}
});

input.addEventListener("input",()=>{
clearBtn.style.display=input.value?"block":"none";
});

clearBtn.addEventListener("click",()=>{
input.value="";
clearBtn.style.display="none";
document.getElementById("movies").innerHTML="";
});

function searchMovie(){

const movieName=input.value;

document.getElementById("loading").style.display="block";

fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=${apiKey}`)
.then(res=>res.json())
.then(data=>{

document.getElementById("loading").style.display="none";

const moviesDiv=document.getElementById("movies");
moviesDiv.innerHTML="";

if(data.Response==="True"){

data.Search.forEach(movie=>{

fetch(`https://www.omdbapi.com/?i=${movie.imdbID}&apikey=${apiKey}`)
.then(res=>res.json())
.then(details=>{

const card=document.createElement("div");
card.className="movie";

card.innerHTML=`
<img src="${movie.Poster}">
<h3>${movie.Title}</h3>
<p>${movie.Year}</p>
<div class="rating">⭐ ${details.imdbRating}</div>
`;

card.onclick=()=>showDetails(details);

moviesDiv.appendChild(card);

});

});

}else{

moviesDiv.innerHTML="<h2>No movies found</h2>";

}

});

}

function showDetails(movie){

const popup=document.getElementById("popup");
const content=document.getElementById("popupContent");

content.innerHTML=`
<h2>${movie.Title}</h2>
<img src="${movie.Poster}" width="200">
<p><b>Year:</b> ${movie.Year}</p>
<p><b>Genre:</b> ${movie.Genre}</p>
<p><b>Plot:</b> ${movie.Plot}</p>
<p><b>Rating:</b> ⭐ ${movie.imdbRating}</p>
<button onclick="closePopup()">Close</button>
`;

popup.style.display="block";

}

function closePopup(){
document.getElementById("popup").style.display="none";
}





