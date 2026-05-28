function showAlert() {
  const status = document.getElementById("status");
  const now = new Date().toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  status.innerHTML = `Satellite data connected successfully. Pembaruan terakhir pukul ${now}.`;
}
