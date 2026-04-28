function tekshir() {
  let togri = 0;
  let notogri = 0;

  let javoblar = {
    q1: "4",
    q2: "15",
    q3: "6",
    q4: "12",
    q5: "4",
    q6: "12",
    q7: "6",
    q8: "16",
    q9: "3",
    q10: "13"
  };

  for (let savol in javoblar) {
    let variantlar = document.getElementsByName(savol);
    let tanlangan = "";

    for (let i = 0; i < variantlar.length; i++) {
      if (variantlar[i].checked) {
        tanlangan = variantlar[i].value;
      }
    }

    if (tanlangan === javoblar[savol]) {
      togri++;
    } else {
      notogri++;
    }
  }

  document.getElementById("natija").innerHTML =
    "To‘g‘ri: " + togri + " ta | Noto‘g‘ri: " + notogri + " ta";
}