let isOpen1 = false;
let isOpen2 = false;
let isOpen3 = false;

// House 1
function viewbtn1() {
    const card = document.getElementById("card1");

    if (isOpen1) {
        card.innerHTML = "";
        isOpen1 = false;
        return;
    }

    const images = [
        "https://cdn.pixabay.com/photo/2023/04/09/00/48/master-bedroom-7910422_1280.jpg",
        "https://e0.pxfuel.com/wallpapers/1013/482/desktop-wallpaper-stylish-bedroom-design-brown-wood-in-the-bedroom-bedroom-idea-modern-interior-design-bedroom-thumbnail.jpg",
        "https://i.pinimg.com/736x/b2/38/cd/b238cd7a8ee288584efc6cd25524820a.jpg",
        "https://i.pinimg.com/originals/cb/66/b8/cb66b8fdc02c944d7e6af11dbc33345b.png",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJpSBr9eRDdTNVbvzkrulsy1oEs9aBSysjSg&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2N-shJSE63e4MLAn8dV_g52Hg2rb6hcT8DQ&s",
        "https://images.pexels.com/photos/1571462/pexels-photo-1571462.jpeg"
    ];

    card.innerHTML = "";

    images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.style.width = "200px";
        img.style.height = "150px";
        img.style.margin = "10px";
        img.style.borderRadius = "10px";
        img.style.transition = "0.3s";
        img.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

        img.addEventListener("mouseover", () => {
            img.style.transform = "scale(1.1)";
            img.style.cursor = "pointer";
        });

        img.addEventListener("mouseout", () => {
            img.style.transform = "scale(1)";
        });

        img.addEventListener("click", () => {
            window.open(src, "_blank");
        });

        card.appendChild(img);
    });

    isOpen1 = true;
}

// House 2
function viewbtn2() {
    const card = document.getElementById("card2");

    if (isOpen2) {
        card.innerHTML = "";
        isOpen2 = false;
        return;
    }

    const images = [
        "https://w0.peakpx.com/wallpaper/923/149/HD-wallpaper-modern-bedroom-design-stylish-interior-gray-bedroom-large-bed-gray-stylish-curtains-modern-interiors.jpg",
        "https://cdn.pixabay.com/photo/2018/10/28/12/37/bedroom-3778695_1280.jpg",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
        "https://img.staticmb.com/mbcontent/images/crop/uploads/2021/8/wallpaper-hd-for-bedroom-wall_1629982509903_0_1200.jpg.webp",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLEyUBtrZK1v1fasG15U0ouHV02czFwtCqqQ&s",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFNBG17DlzVvOIOPWPqENvmlPSdnmLFhY0Lg&s",
        "https://img.freepik.com/free-photo/small-bathroom-with-modern-style-ai-generated_23-2150694910.jpg",
        "https://w0.peakpx.com/wallpaper/954/760/HD-wallpaper-luxurious-bathroom-design-stylish-interior-brown-blue-bathroom-modern-interior-design.jpg",
        "https://images.pexels.com/photos/36121733/pexels-photo-36121733.jpeg"
    ];

    card.innerHTML = "";

    images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.style.width = "200px";
        img.style.height = "150px";
        img.style.margin = "10px";
        img.style.borderRadius = "10px";
        img.style.transition = "0.3s";
        img.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

        img.addEventListener("mouseover", () => {
            img.style.transform = "scale(1.1)";
            img.style.cursor = "pointer";
        });

        img.addEventListener("mouseout", () => {
            img.style.transform = "scale(1)";
        });

        img.addEventListener("click", () => {
            window.open(src, "_blank");
        });

        card.appendChild(img);
    });

    isOpen2 = true;
}

// House 3
function viewbtn() {
    const card = document.getElementById("card3");

    if (isOpen3) {
        card.innerHTML = "";
        isOpen3 = false;
        return;
    }

    const images = [
        "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a",
        "https://images.rawpixel.com/image_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEyL3AtNDY4LXBtLTEyNjktMDQtbW9ja3VwLmpwZw.jpg",
        "https://assets.wfcdn.com/im/01600775/resize-h500-w750%5Ecompr-r85/3310/331073657/default_name.jpg",
        "https://p0.hippopx.com/preview/338/781/154/bathroom-interior-home-shower.jpg",
        "https://burst.shopifycdn.com/photos/gray-and-white-tiled-shower.jpg?width=1000&format=pjpg&exif=0&iptc=0"
    ];

    card.innerHTML = "";

    images.forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.style.width = "200px";
        img.style.height = "150px";
        img.style.margin = "10px";
        img.style.borderRadius = "10px";
        img.style.transition = "0.3s";
        img.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";

        img.addEventListener("mouseover", () => {
            img.style.transform = "scale(1.1)";
            img.style.cursor = "pointer";
        });

        img.addEventListener("mouseout", () => {
            img.style.transform = "scale(1)";
        });

        img.addEventListener("click", () => {
            window.open(src, "_blank");
        });

        card.appendChild(img);
    });

    isOpen3 = true;
}

const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", function(){
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if(email === "admin2004@gmail.com" && password === "admin2004"){
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("logoutBtn").style.display = "block";
    }
    else{
        document.getElementById("error").textContent = "Invalid Email Or Password";
    }
});

//logout-Button

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function(){
    document.getElementById("loginPage").style.display = "flex";
    logoutBtn.style.display = "none";
});