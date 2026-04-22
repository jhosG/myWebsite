const form = document.querySelector("#productForm");
const cardsContainer = document.querySelector("#cardsContainer");

form.addEventListener("submit", function (event){
    
    event.preventDefault(); /* If we refresh the website it will stop the information from being erased*/
    const image = document.querySelector("#image").value.trim(); 
    const title = document.querySelector("#title").value.trim(); 
    const CPU = document.querySelector("#CPU").value.trim();                                                         
    const GPU = document.querySelector("#GPU").value.trim();
    const RAM = document.querySelector("#RAM").value.trim();
    const motherboard = document.querySelector("#motherboard").value.trim();
    const powerUnit = document.querySelector("#powerUnit").value.trim();
    const storageUnit = document.querySelector("#storageUnit").value.trim();
    const cooler = document.querySelector("#cooler").value.trim();
      /*  return Stops the function */
    const card = document.createElement('article');
    card.classList.add('card');
    const img = document.createElement("img");
    img.src = image;
    img.alt = title;

    const mainTitle = document.createElement("h2");
    mainTitle.textContent = title;

    const paragraphCPU = document.createElement("p");
    paragraphCPU.textContent = CPU;

    const paragraphGPU = document.createElement("p");
    paragraphGPU.textContent = GPU;

    const paragraphRAM = document.createElement("p");
    paragraphRAM.textContent = RAM;
    
    const paragraphMotherboard = document.createElement("p");
    paragraphMotherboard.textContent = motherboard;

    const paragraphPowerUnit = document.createElement("p");
    paragraphPowerUnit.textContent = powerUnit;

    const paragraphStorageUnit = document.createElement("p");
    paragraphStorageUnit.textContent = storageUnit;

    const paragraphCooler = document.createElement("p");
    paragraphCooler.textContent = cooler;
    
    
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.textContent="delete";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function(event){
        event.preventDefault();
        card.remove();
    })

    deleteBtn.addEventListener('clic', function(){
    card.remove();
    });

    
    card.appendChild(img);
    card.appendChild(mainTitle);
    card.appendChild(paragraphCPU);
    card.appendChild(paragraphGPU);
    card.appendChild(paragraphRAM);
    card.appendChild(paragraphMotherboard);
    card.appendChild(paragraphPowerUnit);
    card.appendChild(paragraphStorageUnit);
    card.appendChild(paragraphCooler);
    card.appendChild(deleteBtn);

    cardsContainer.appendChild(card); 

    form.reset();


});
