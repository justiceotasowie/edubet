const divContainer = document.querySelector("#divContainer");
const path = "../text-data/data.json";

const getImages = async () => {
  try {
    const response = await fetch(path);
    if (!response.ok) throw new Error(await response.text());
    
    const data = await response.json();
    console.log(data.images);
    
    showImages(data.images);
    
    // START SLIDE ONLY AFTER IMAGES ARE CREATED
    startSlider();

  } catch (error) {
    console.log(error);
  }
};

const showImages = (images) => {
  // Clear first if needed
  divContainer.innerHTML = "";
  
  images.forEach(d => {
    const section = document.createElement("section");
    // d is an object? use d.images or d.src
    // If your json is like { "images": "image1.jpg" } then use d.images
    // If your json is like ["image1.jpg"] then use d
    const src = typeof d === 'string' ? d : d.images;
    section.innerHTML = `<img src="${src}" alt="">`;
    divContainer.appendChild(section);
  });
};

let currentIndex = 0;
let sections = []; // will be filled later

function startSlider() {
  sections = divContainer.querySelectorAll("section");
  console.log("sections created:", sections.length);

  if (sections.length === 0) return;

  function showNextSlide() {
    sections[currentIndex].scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest"
    });
    console.log("showing:", currentIndex);
    currentIndex = (currentIndex + 1) % sections.length;
  }

  showNextSlide();
  setInterval(showNextSlide, 5000);
}

getImages(); // Call last