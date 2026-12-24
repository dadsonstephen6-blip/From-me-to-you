
const photoUpload = document.getElementById("photoUpload");
const videoUpload = document.getElementById("videoUpload");

const photoGrid = document.getElementById("photoGrid");
const videoGrid = document.getElementById("videoGrid");

const photoCount = document.getElementById("photoCount");
const videoCount = document.getElementById("videoCount");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");


// PHOTOS

photoUpload.addEventListener("change", function () {

    const files = Array.from(this.files);

    if (files.length > 8) {
        alert("Please select a maximum of 8 photos.");
        this.value = "";
        return;
    }

    photoGrid.innerHTML = "";

    photoCount.textContent = `${files.length} of 8 photos selected`;

    files.forEach(file => {

        const imageURL = URL.createObjectURL(file);

        const item = document.createElement("div");
        item.className = "photo-item";

        const image = document.createElement("img");
        image.src = imageURL;
        image.alt = "Our memory";

        item.appendChild(image);
        photoGrid.appendChild(item);

        item.addEventListener("click", () => {
            lightboxImage.src = imageURL;
            lightbox.classList.add("active");
        });

    });

});


// VIDEOS

videoUpload.addEventListener("change", function () {

    const files = Array.from(this.files);

    if (files.length > 6) {
        alert("Please select a maximum of 6 videos.");
        this.value = "";
        return;
    }

    videoGrid.innerHTML = "";

    videoCount.textContent = `${files.length} of 6 videos selected`;

    files.forEach(file => {

        const videoURL = URL.createObjectURL(file);

        const item = document.createElement("div");
        item.className = "video-item";

        const video = document.createElement("video");
        video.src = videoURL;
        video.controls = true;
        video.preload = "metadata";

        item.appendChild(video);
        videoGrid.appendChild(item);

    });

});


// CLOSE PHOTO LIGHTBOX

closeLightbox.addEventListener("click", () => {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
});

lightbox.addEventListener("click", event => {

    if (event.target === lightbox) {
        lightbox.classList.remove("active");
        lightboxImage.src = "";
    }

});
