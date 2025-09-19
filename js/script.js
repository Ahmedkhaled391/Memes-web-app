let btn = document.querySelector(".btn");
let inp = document.querySelector("input");
let par = document.querySelector("p");
let memeDiv = document.querySelector(".meme-div");   

btn.addEventListener("click", () => {  
    let index = Number(inp.value); 
    if (isNaN(index) || (index < 0 || index >99) || inp.value==='' ) {
        par.textContent = "Please enter a valid number";
        memeDiv.innerHTML = '';
    } else {
        fetch('https://api.imgflip.com/get_memes')
            .then(res => res.json())
            .then(memesdata => {
                par.textContent = "";
                let myName = memesdata.data.memes[index].name; 
                let url = memesdata.data.memes[index].url;     

                memeDiv.innerHTML = `<h3>${myName}</h3> <img src="${url}" class="img-fluid"> `;
            });
    }
    inp.value = '';
});

inp.addEventListener("keydown", (e) => {
    if (e.key === "Enter")btn.click(); 
});



