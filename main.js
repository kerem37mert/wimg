const input = document.querySelector("input[type=file]");
const imgContainer = document.querySelector(".images");

imgContainer.style.cssText = "dispay: flex; gap: 1rem;";

input.addEventListener("change", (e) => {
    const files = e.target.files;
    console.log(files);

    for (let i= 0; i < files.length; i++) {
        const blob = new Blob([files[i]]);
        const url = URL.createObjectURL(blob);

        const imgItem = document.createElement("img");
        imgItem.setAttribute("src", url);
        imgContainer.appendChild(imgItem);
    }
})