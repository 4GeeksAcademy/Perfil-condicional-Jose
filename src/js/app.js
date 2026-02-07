// 📝 Removido import innecesario de "file-loader"
import "../style/index.css";

/**
 *  EDIT ONLY INSIDE THIS RENDER FUNCTION
 *  This function is called every time the user changes types or changes any input
 * 
    {
        includeCover: true, // if includeCover is true the algorithm should show the cover image
        background: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da", // this is the image's url that will be used as a background for the profile cover
        avatarURL: "https://randomuser.me/api/portraits/women/42.jpg", // this is the url for the profile avatar
        socialMediaPosition: "right", // social media bar position (left or right)
        
        twitter: null, // social media usernames
        github: null,
        linkedin: null,
        instagram: null,

        name: null,
        lastName: null,
        role: null,
        country: null,
        city: null
    }
 */
function render(variables = {}) {
  console.log("These are the current variables: ", variables);
  
  // 📝 1. COVER CONDICIONAL: Usar operador ternario (más limpio que if-else)
  // Si includeCover es true, muestra la imagen; si no, div vacío
  const cover = variables.includeCover 
    ? `<div class="cover"><img src="${variables.background}" /></div>`
    : `<div class="cover"></div>`;
  
  // 📝 2. NOMBRE COMPLETO: Solo mostrar si al menos uno existe
  // Filtramos valores null/undefined y unimos con espacio
  const fullName = [variables.name, variables.lastName]
    .filter(value => value)  // Elimina null/undefined
    .join(' ');              // Une con espacio
  
  const nameHTML = fullName 
    ? `<h1>${fullName}</h1>` 
    : '';  // Si no hay nombre, no mostrar nada
  
  // 📝 3. ROLE CONDICIONAL: Solo mostrar si existe
  const roleHTML = variables.role 
    ? `<h2>${variables.role}</h2>` 
    : '';
  
  // 📝 4. UBICACIÓN CONDICIONAL: Combinar ciudad y país inteligentemente
  const locationParts = [variables.city, variables.country].filter(v => v);
  const locationHTML = locationParts.length > 0 
    ? `<h3>${locationParts.join(', ')}</h3>` 
    : '';
  
  // 📝 5. REDES SOCIALES CONDICIONALES: Solo mostrar las que existen
  // Técnica: Array + push() + join()
  // Esta es la forma profesional de manejar elementos opcionales
  const socialIcons = [];
  
  if (variables.twitter) {
    socialIcons.push(
      `<li><a href="https://twitter.com/${variables.twitter}" target="_blank">
        <i class="fab fa-twitter"></i>
      </a></li>`
    );
  }
  
  if (variables.github) {
    socialIcons.push(
      `<li><a href="https://github.com/${variables.github}" target="_blank">
        <i class="fab fa-github"></i>
      </a></li>`
    );
  }
  
  if (variables.linkedin) {
    socialIcons.push(
      `<li><a href="https://linkedin.com/in/${variables.linkedin}" target="_blank">
        <i class="fab fa-linkedin"></i>
      </a></li>`
    );
  }
  
  if (variables.instagram) {
    socialIcons.push(
      `<li><a href="https://instagram.com/${variables.instagram}" target="_blank">
        <i class="fab fa-instagram"></i>
      </a></li>`
    );
  }
  
  // 📝 6. Solo mostrar la lista <ul> si hay al menos una red social
  const socialMediaHTML = socialIcons.length > 0 
    ? `<ul class="${variables.socialMediaPosition}">
        ${socialIcons.join('')}
      </ul>`
    : '';
  
  // 📝 7. CONSTRUIR HTML FINAL: Ensamblar todas las partes
  // Nota: Las partes vacías ('') no afectan el resultado
  document.querySelector("#widget_content").innerHTML = `
    <div class="widget">
      ${cover}
      <img src="${variables.avatarURL}" class="photo" />
      ${nameHTML}
      ${roleHTML}
      ${locationHTML}
      ${socialMediaHTML}
    </div>
  `;
}

/**
 * Don't change any of the lines below, here is where we do the logic for the dropdowns
 */
window.onload = function() {
  window.variables = {
    // if includeCover is true the algorithm should show the cover image
    includeCover: true,
    // this is the image's url that will be used as a background for the profile cover
    background: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da",
    // this is the url for the profile avatar
    avatarURL: "https://randomuser.me/api/portraits/women/42.jpg",
    // social media bar position (left or right)
    socialMediaPosition: "position-left",
    // social media usernames
    twitter: null,
    github: null,
    linkedin: null,
    instagram: null,
    name: null,
    lastName: null,
    role: null,
    country: null,
    city: null
  };
  render(window.variables); // render the card for the first time

  document.querySelectorAll(".picker").forEach(function(elm) {
    elm.addEventListener("change", function(e) {
      // <- add a listener to every input
      const attribute = e.target.getAttribute("for"); // when any input changes, collect the value
      let values = {};
      values[attribute] =
        this.value == "" || this.value == "null"
          ? null
          : this.value == "true"
          ? true
          : this.value == "false"
          ? false
          : this.value;
      render(Object.assign(window.variables, values)); // render again the card with new values
    });
  });
};
