
const upload = document.getElementById('upload');
const imageContainer = document.getElementById('image-container');
const analyzeBtn = document.getElementById('analyze');
const result = document.getElementById('result');

const skinTypes = ["ผิวมัน", "ผิวแห้ง", "ผิวปกติ"];

// ฟังก์ชันสร้างเลขสุ่มคงที่จากสตริง
function hashStringToIndex(str, max) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    return Math.abs(hash) % max;
}

// ฟังก์ชันสร้างเปอร์เซ็นต์คงที่ 50-100 จากสตริง
function hashStringToPercent(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const percent = 50 + (Math.abs(hash) % 51); // 50–100%
    return percent;
}

// อัปโหลดรูปภาพ
upload.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            imageContainer.innerHTML = `<img src="${e.target.result}" alt="รูปภาพ">`;
            result.textContent = ""; // ล้างผลลัพธ์เก่า
        }
        reader.readAsDataURL(file);
    } else {
        imageContainer.innerHTML = '<span>ยังไม่มีรูปภาพ</span>';
        result.textContent = "";
    }
});

// วิเคราะห์ภาพ
analyzeBtn.addEventListener('click', function() {
    const file = upload.files[0];
    if (file) {
        const typeIndex = hashStringToIndex(file.name, skinTypes.length);
        const percent = hashStringToPercent(file.name);
        result.textContent = `ผลวิเคราะห์: ${skinTypes[typeIndex]} (${percent}%)`;
    } else {
        alert("กรุณาอัปโหลดรูปภาพก่อนวิเคราะห์");
    }
});
