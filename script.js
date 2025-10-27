/*///////////////////////////////////////////////////////////////////////////////

objectif :  lier le fichier script.js à la page HTML
            le but est de gérer la lightbox pour permettre d'afficher le contenu des dossiers
Rédaction : Ivan
Date :      10/2025
version :   1.0
Cadre :     EST2 - HTML/CSS/JS petit projet noté pour apprendre à gérer un projet web

*/////////////////////////////////////////////////////////////////////////////////


const NbrOfImages = 
{
    pPortrait: 3,
    pPaysage: 5,
    dPortrait: 0,
    dPaysage: 0,
    dPersonnage: 0
}


// permet de lier le fichier script.js à la page HTML
const body = document.body;
const section = body.getAttribute("data-section");
// selection de l'élément avec la classe "categories"
const container = document.querySelector(".categories");
// selection de tous les éléments avec la classe "category"
const category = document.querySelectorAll(".category");

const btnPrev = document.getElementById("prev");
const btnNext = document.getElementById("next");
const btnClose = document.getElementById("close");

console.log(section);
console.log(container);
console.log(category);

let currentType = null;  // portrait ou paysage
let currentIndex = 1;    // numéro de la photo en cours

// ajout d'un écouteur d'événement "click" à chaque élément avec la classe "category" cat contiendra la catégorie cliquée
/*category.forEach(cat => {
  cat.addEventListener("click", () => 
    {
        console.log("Tu as cliqué sur :", cat);
        const type = cat.getAttribute("data-folder");
        console.log("Type :", type);

        // On construit le chemin vers la première image
        const src = `images/${section}/${type}/p1.jpeg`;
        console.log("Chemin de l'image :", src);


        // On récupère les éléments de la lightbox
        const lightbox = document.getElementById("lightbox");
        const lightboxImage = document.getElementById("lightbox-image");
        const lightboxCaption = document.getElementById("lightbox-caption");

        // On met à jour le contenu
        lightboxImage.src = src;
        lightboxImage.alt = `${type} 1`;
        lightboxCaption.textContent = `${section} - ${type} - 1`;

        // On rend la lightbox visible
        lightbox.classList.remove("hidden");
        lightbox.classList.add("visible");
    });
});*/

////////////////////////////////////////////////////////////////////////////////
// Modification du style en fonction de la section
////////////////////////////////////////////////////////////////////////////////

category.forEach(cat => {
  cat.addEventListener("click", () => {
    currentType = cat.getAttribute("data-folder");
    currentIndex = 1;
    showImage();
  });
});

function showImage() 
{
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxCaption = document.getElementById("lightbox-caption");
    let src = '';
  // on construit le chemin de l'image
    if (currentType == "portrait")
    {
        src = `images/${section}/${currentType}/p${currentIndex}.jpg`;
    }
    else if (currentType == "paysage")
    {
        src = `images/${section}/${currentType}/l${currentIndex}.jpg`;
    }
    else if (currentType == "personnage")
    {
        src = `images/${section}/${currentType}/c${currentIndex}.jpg`;
    }
    console.log("Chemin de l'image :", src);
    console.log("section :", section);
    lightboxImage.src = src;
    lightboxImage.alt = `${currentType} ${currentIndex}`;
    lightboxCaption.textContent = `${currentType} - image ${currentIndex}`;
    lightbox.classList.remove("hidden");
    lightbox.classList.add("visible");
}
btnNext.addEventListener("click", () => 
{
    currentIndex++;
    // sert à remttre à 0 l'indexe qui permet de naviger entre les photos en se basant à contsant sur le nombre d'images dans chaque dossier
    if ((section == 'photo' && currentType == 'portrait' && currentIndex > NbrOfImages.pPortrait) ||
        (section == 'photo' && currentType == 'paysage' && currentIndex > NbrOfImages.pPaysage) ||
        (section == 'dessin' && currentType == 'portrait' && currentIndex > NbrOfImages.dPortrait) ||
        (section == 'dessin' && currentType == 'paysage' && currentIndex > NbrOfImages.dPaysage) ||
        (section == 'dessin' && currentType == 'personnage' && currentIndex > NbrOfImages.dPersonnage))
    {
        currentIndex = 1;
    }
    showImage();    
});

btnPrev.addEventListener("click", () => 
{
    currentIndex--;
    if (currentIndex < 1)
    {
        if (section == 'photo' && currentType == 'portrait')
        {
            currentIndex = NbrOfImages.pPortrait;
        }
        else if (section == 'photo' && currentType == 'paysage')
        {
            currentIndex = NbrOfImages.pPaysage;
        }
        else if (section == 'dessin' && currentType == 'portrait')
        {
            currentIndex = NbrOfImages.dPortrait;
        }
        else if (section == 'dessin' && currentType == 'paysage')
        {
            currentIndex = NbrOfImages.dPaysage;
        }
        else if (section == 'dessin' && currentType == 'personnage')
        {
            currentIndex = NbrOfImages.dPersonnage;
        }
    }
    showImage();    
});

btnClose.addEventListener("click", () => {
    const lightbox = document.getElementById("lightbox");
    lightbox.classList.add("hidden");
    lightbox.classList.remove("visible");
});
