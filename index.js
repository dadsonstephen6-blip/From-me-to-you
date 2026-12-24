
/* PAGE NAVIGATION */

const welcomePage = document.getElementById("welcome");
const letterPage = document.getElementById("letter-page");
const memoriesPage = document.getElementById("memories-page");

function showPage(page) {

    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    page.classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* OPEN ENVELOPE */

const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");

openButton.addEventListener("click", () => {

    envelope.classList.add("open");

    openButton.disabled = true;
    openButton.textContent = "OPENING YOUR LETTER...";

    setTimeout(() => {
        showPage(letterPage);
    }, 1100);

});


/* GO TO MEMORIES */

document.getElementById("memoriesButton")
.addEventListener("click", () => {

    showPage(memoriesPage);

});


/* PHOTO UPLOAD */

const photoUpload = document.getElementById("photoUpload");
const photoGrid = document.getElementById("photoGrid");

photoUpload.addEventListener("change", function() {

    const files = Array.from(this.files);

    if (files.length > 8) {
        alert("Please select a maximum of 8 pictures.");
        this.value = "";
        return;
    }

    photoGrid.innerHTML = "";

    for (let i = 0; i < 8; i++) {

        const item = document.createElement("div");
        item.className = "photo-item";

        if (files[i]) {

            const image = document.createElement("img");

            image.src = URL.createObjectURL(files[i]);
            image.alt = "Memory " + (i + 1);

            image.addEventListener("click", () => {

                document.getElementById("lightboxImage").src = image.src;

                document.getElementById("lightbox")
                    .classList.add("show");

            });

            item.appendChild(image);

        } else {

            item.innerHTML = `
                <div class="photo-placeholder">
                    <span>♡</span>Photo ${i + 1}
                </div>
            `;

        }

        photoGrid.appendChild(item);

    }

});


/* VIDEO UPLOAD */

const videoUpload = document.getElementById("videoUpload");
const videoGrid = document.getElementById("videoGrid");

videoUpload.addEventListener("change", function() {

    const files = Array.from(this.files);

    if (files.length > 6) {
        alert("Please select a maximum of 6 videos.");
        this.value = "";
        return;
    }

    videoGrid.innerHTML = "";

    for (let i = 0; i < 6; i++) {

        const item = document.createElement("div");
        item.className = "video-item";

        if (files[i]) {

            const video = document.createElement("video");

            video.src = URL.createObjectURL(files[i]);
            video.controls = true;
            video.playsInline = true;
            video.preload = "metadata";

            item.appendChild(video);

        } else {

            item.innerHTML = `
                <div class="video-placeholder">
                    Video ${i + 1} ♡
                </div>
            `;

        }

        videoGrid.appendChild(item);

    }

});


/* CLOSE PHOTO LIGHTBOX */

const lightbox = document.getElementById("lightbox");

document.getElementById("closeLightbox")
.addEventListener("click", () => {

    lightbox.classList.remove("show");

});

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});
