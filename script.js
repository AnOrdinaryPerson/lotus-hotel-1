// Prices
const PRICE_SINGLE = 150000;
const PRICE_DOUBLE = 250000;

// Your ACB account number here:
const ACB_ACCOUNT = "123456789";  // <- replace with your real account number

function updateTotal() {
  const single = parseInt(document.getElementById("singleSlider").value, 10);
  const double = parseInt(document.getElementById("doubleSlider").value, 10);

  // Update counts
  document.getElementById("singleValue").innerText = single;
  document.getElementById("doubleValue").innerText = double;

  // Calculate total
  const total = (single * PRICE_SINGLE) + (double * PRICE_DOUBLE);
  document.getElementById("totalAmount").innerText = total.toLocaleString();

  // Update VietQR
  const qrImg = document.getElementById("qrcodeImg");
  if (total > 0) {
    qrImg.src = `https://img.vietqr.io/image/ACB-${ACB_ACCOUNT}-qr_only.png?amount=${total}&addInfo=Hotel1Booking`;
  } else {
    qrImg.src = ""; // clear QR if no rooms selected
  }
}
