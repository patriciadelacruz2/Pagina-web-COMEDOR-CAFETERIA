const welcomeText = document.getElementById("welcome-text");
if (welcomeText) {
    welcomeText.addEventListener("mouseenter", () => {
        welcomeText.textContent = "¡Gracias por visitar nuestra página!";
        welcomeText.style.borderColor = "#0056b3";
        welcomeText.style.color = "#0056b3";
    });
    welcomeText.addEventListener("mouseleave", () => {
        welcomeText.textContent = "¡Bienvenidos a nuestra casa!";
        welcomeText.style.borderColor = "transparent";
        welcomeText.style.color = "inherit";
    });
}

function handleOrderClick() {
    alert("¡Gracias por preferirnos! Te redirigiremos a nuestro WhatsApp para tomar tu orden.");
    window.open("https://wa.me/18092169876", "_blank");
}

function orderItem(productName) {
    alert(`Has seleccionado: ${productName}.\nTe llevaremos a WhatsApp para completar tu pedido.`);
    window.open(`https://wa.me/18092169876?text=Hola, quiero ordenar: ${productName}`, "_blank");
}

const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
        mobileMenu.classList.toggle("flex");
    });
}

document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("flex");
    });
});

function showTab(category) {
    document.querySelectorAll('.menu-grid').forEach(tab => tab.classList.add("hidden"));
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove("active-tab");
        btn.classList.add("bg-white", "text-slate-600");
    });
    document.getElementById(`tab-${category}`).classList.remove("hidden");
    document.getElementById(`btn-${category}`).classList.add("active-tab");
    document.getElementById(`btn-${category}`).classList.remove("bg-white", "text-slate-600");
}

function toggleMenuTitleColor() {
    const title = document.getElementById("menu-title");
    if (title) {
        if (title.style.color === "rgb(201, 42, 42)") {
            title.style.color = "inherit";
        } else {
            title.style.color = "#c92a2a";
        }
    }
}

const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
function openModal(imageSrc) {
    if (modal && modalImg) {
        modalImg.src = imageSrc;
        modal.classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }
}
function closeModal() {
    if (modal) {
        modal.classList.add("hidden");
        document.body.style.overflow = "auto";
    }
}
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") closeModal();
});