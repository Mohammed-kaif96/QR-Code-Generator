function generateQR() {
  const name = document.getElementById("name").value;
  const upi = document.getElementById("upi").value;
  const amount = document.getElementById("amount").value;

  if (!upi) {
    alert("Please enter UPI ID");
    return;
  }

  const upiURL = `upi://pay?pa=${upi}&pn=${encodeURIComponent(name)}&am=${amount}&cu=INR`;

  const qrAPI = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(upiURL)}`;

  document.getElementById("qrImage").src = qrAPI;
  document.getElementById("displayName").innerText = name || "Your Name";
  document.getElementById("upiText").innerText = upi;
  document.getElementById("amountText").innerText = amount ? `₹ ${amount}` : "";
}
