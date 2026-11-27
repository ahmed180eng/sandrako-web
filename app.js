document.getElementById("year").textContent = new Date().getFullYear();
const quoteForm = document.getElementById("quote-form");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!quoteForm.reportValidity()) return;
    const data = new FormData(quoteForm);
    const value = (key) => String(data.get(key) || "").trim();
    const lines = [
      "طلب عرض سعر جديد من موقع SANDRAKO",
      "الاسم: " + value("customer"),
      "رقم الموبايل: " + value("phone"),
      "الغرفة: " + (value("room") || "غير محدد"),
      "نوع الستارة: " + value("style"),
      "العرض: " + (value("width") ? value("width") + " سم" : "لم يحدد"),
      "الارتفاع: " + (value("height") ? value("height") + " سم" : "لم يحدد"),
      "عدد الوحدات: " + value("quantity"),
      "التركيب: " + (data.get("installation") ? "مطلوب" : "غير مطلوب"),
      "ملاحظات: " + (value("notes") || "لا يوجد"),
      "ملاحظة: مطلوب مراجعة الخامة والموديل وقواعد القص قبل اعتماد السعر."
    ];
    window.location.href = "https://wa.me/201016250315?text=" + encodeURIComponent(lines.join("\n"));
  });
}
