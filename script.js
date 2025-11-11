let total = 0;
let orders = [];

function addItem(name, price) {
  orders.push({ name, price });
  total += price;
  updateUI();

  playClickSound();
}

function updateUI() {
  const list = document.getElementById("orderList");
  list.innerHTML = orders.map(item => `<div>${item.name} - Rs.${item.price}</div>`).join('');
  document.getElementById("total").innerText = `Total: Rs.${total}`;
}

function clearOrder() {
  total = 0;
  orders = [];
  updateUI();
}

function playClickSound() {
  const sound = document.getElementById("clickSound");
  sound.currentTime = 0;
  sound.play();
}

function showPopup(message, type="success") {
  const popup = document.getElementById("popup");
  popup.textContent = message;

  // Add type class
  popup.className = ""; // reset classes
  popup.classList.add("show", type);

  // Hide after 1.5 seconds
  setTimeout(() => {
    popup.classList.remove("show", type);
  }, 1500);
}

function payNow() {
  if (orders.length === 0) {
    showPopup("No items in order!", "error");
    return;
  }

  showPopup(`Payment Successful! Total: Rs.${total}`, "success");

  // Generate PDF receipt
  generatePDF();

  clearOrder();
}

function showPopup(message, type="success") {
  const popup = document.getElementById("popup");
  const icon = document.getElementById("popupIcon");
  const msg = document.getElementById("popupMessage");

  msg.textContent = message;

  if(type === "success") {
    icon.textContent = "✔️"; // green tick
    popup.style.backgroundColor = "#218838";
  } else {
    icon.textContent = "❌"; // red cross
    popup.style.backgroundColor = "#ff6347";
  }

  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.remove("show");
  }, 1500);
}


// Press Enter to trigger Pay Now
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    // Only trigger if there are items in the order
    if (orders.length > 0) {
      document.getElementById("payNowBtn").click();
    }
  }
});

function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Food Shop POS Receipt", 20, 20);

  doc.setFontSize(12);
  let y = 40;
  orders.forEach(item => {
    doc.text(`${item.name} - Rs.${item.price}`, 20, y);
    y += 10;
  });

  doc.setFontSize(14);
  doc.text(`Total: Rs.${total}`, 20, y + 10);

  doc.setFontSize(10);
  doc.text("Thank you for your purchase!", 20, y + 25);

  // Save PDF automatically
  doc.save(`Receipt_${Date.now()}.pdf`);
}
