function formm() {
            window.location.href = "form.html";
        }
let buttonn = document.getElementById("sub");

let data = [
    {Name:"Rice", Rainfall:1250, Temperature:27.5, Soil:"Clayey Soil", img:"https://t3.ftcdn.net/jpg/01/23/23/70/360_F_123237023_ACOOa5bD0mRRP5T1SsVUEDviZbCa13L1.jpg", yield:"50 tons/ha"},
    {Name:"Ragi", Rainfall:750, Temperature:30, Soil:"Red Loamy Soil", img:"https://villagesquare.in/wp-content/uploads/2022/12/01-14-scaled.jpg", yield:"3.15 tons/ha"},
    {Name:"Maize", Rainfall:625, Temperature:26.5, Soil:"Alluvial Soil", img:"https://t3.ftcdn.net/jpg/05/43/33/90/360_F_543339060_47tywFrfEyj9NdrZEw0DVxDSnBPHw5Jn.jpg", yield:"3.23 tons/ha"},
    {Name:"Sorgham", Rainfall:500, Temperature:31, Soil:"Loamy Soil", img:"https://media.istockphoto.com/id/1284394529/photo/ripe-milo-grain-heads-park-county-indiana.jpg?s=612x612&w=0&k=20&c=pchDlSvCfukbCfi_NW6mnLMJoaBwX1RTjdyJKlKn7A4=", yield:"3.17 tons/ha"},
    {Name:"Cotton", Rainfall:600, Temperature:29.5, Soil:"Black Soil", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-eXBy4yquQ2tlX33CI_l9uS16JOzR6gk4Xw&s", yield:"1.9 tons/ha"},
    {Name:"Sugarcane", Rainfall:2750, Temperature:33.5, Soil:"Black Soil", img:"https://static.wixstatic.com/media/6e2303_4f8371354e4841ea9b2e392c0ff76c4e~mv2.webp", yield:"200 tons/ha"},
    {Name:"Sunflower", Rainfall:475, Temperature:25, Soil:"Loamy Soil", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcrOz0HcCTH_MvyvGvu0U2ndLMlVyJd-qTqQ&s", yield:"2.825 tons/ha"},
    {Name:"Sesame", Rainfall:475, Temperature:30, Soil:"Sandy Loamy Soil", img:"https://www.shutterstock.com/image-photo/sesame-seed-plants-growing-area-260nw-2197828509.jpg", yield:"0.85 tons/ha"},
    {Name:"Soybean", Rainfall:675, Temperature:28.5, Soil:"Loamy Soil", img:"https://www.plantchampion.com/wp-content/uploads/2021/06/shutterstock_1052169089_EDITED_FORWEB.jpg", yield:"2.4 tons/ha"},
    {Name:"Groundnut", Rainfall:600, Temperature:30, Soil:"Sandy Loamy Soil", img:"https://www.protectourlivelihood.in/wp-content/uploads/2025/04/Image-Groundnut.jpg", yield:"2.92 tons/ha"}
];

buttonn.addEventListener("click", function () {
    localStorage.setItem("results", JSON.stringify(data));
    window.location.href = "allcrop.html";
});