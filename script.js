// HTML element တွေကို JavaScript ထဲမှာ ခေါ်သုံးမယ်
const item1Input = document.getElementById("item1_load");
const item2Input = document.getElementById("item2_load");
const calculateButton = document.getElementById("calculateButton");
const totalLoadDisplay = document.getElementById("totalLoad");

// "တွက်ရန်" ခလုတ်ကို နှိပ်လိုက်ရင် ဒီ function ကို အလုပ်လုပ်စေမယ်
calculateButton.addEventListener("click", function() {
    
    // input box ထဲက စာသား (text) တွေကို ကိန်းဂဏန်း (number) အဖြစ် ပြောင်းမယ်
    const load1 = parseFloat(item1Input.value) || 0; // တကယ်လို့ ဘာမှမထည့်ရင် 0 လို့ သတ်မှတ်မယ်
    const load2 = parseFloat(item2Input.value) || 0;
    
    // စုစုပေါင်း load ကို တွက်မယ်
    const total = load1 + load2;
    
    // ရလာတဲ့ အဖြေကို HTML ထဲက "totalLoad" နေရာမှာ ထည့်ပြမယ်
    totalLoadDisplay.textContent = total;
});