function ucitajStranicu(putanja) {
  const okvir = document.getElementById("okvirStranice");
  if (okvir) {
    okvir.src = putanja;
  }
}

document.addEventListener("DOMContentLoaded", function () {
  const dugmeMeni = document.getElementById("studentFunZoneBtn");
  const meniOmotac = document.getElementById("studentFunZoneMeni");

  if (dugmeMeni && meniOmotac) {
    dugmeMeni.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      meniOmotac.classList.toggle("otvoren");
    });

    document.addEventListener("click", function () {
      meniOmotac.classList.remove("otvoren");
    });
  }
});
