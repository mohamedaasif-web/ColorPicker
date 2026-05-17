const fileInput = document.getElementById('image');
const imagePreview = document.querySelector('.image-container img');
const errorMsg = document.getElementById('error');
const pickColorBtn = document.getElementById('btnPicker');
const colorContainer = document.querySelector('.selected-colors');

//Picture Preview
fileInput.onchange = (e) => {
    const reader = new FileReader();
    reader.onload = () => (imagePreview.src = reader.result);
    reader.readAsDataURL(e.target.files[0]);
};

//Show Color Code

if ("EyeDropper" in window) {
    const eyeDropper = new EyeDropper();
    pickColorBtn.onclick = async () => {
        try {
            const { sRGBHex } = await eyeDropper.open();
            const colors = JSON.parse(localStorage.getItem("colors")) || [];
            localStorage.setItem("colors", JSON.stringify([...colors, sRGBHex]));
            loadSelectedColors();
        }
        catch (error) {
            errorMsg.innerHTML = "Error! : " + error.message;
        }
    }

} else {
    errorMsg.innerHTML = "Your Browser does not support EyeDropper API";
    pickColorBtn.disabled = true;
}

//Clear All Colors
const removeColor = (color) => {
    const colors = JSON.parse(localStorage.getItem("colors")) || [];
    const data = colors.filter((c) => c !== color);
    localStorage.setItem("colors", JSON.stringify(data));
    loadSelectedColors();
};


//Helper function to convert RGB to Hex
const getConstrastColor = (hex) => ((0.299 * parseInt(hex.substr(1, 2), 16) + 0.587 * parseInt(hex.substr(3, 2), 16) + 0.114 * parseInt(hex.substr(5, 2), 16)) / 255 > 0.5 ? "#000" : "#fff");


//load selected colors from local storage

const loadSelectedColors = () => {
    const colors = JSON.parse(localStorage.getItem("colors")) || [];
    colorContainer.innerHTML = colors.length ? colors.map((color) => `<div class="color" style="color: ${getConstrastColor(color)}; background: ${color};" ondblclick="removeColor('${color}')">${color}</div>`).join("") : "Pick your Favorite Colors";

};

loadSelectedColors();