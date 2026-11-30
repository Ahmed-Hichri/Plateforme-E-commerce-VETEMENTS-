let panier = JSON.parse(localStorage.getItem("panier_berska")) || [];

window.onload = function () {
  mettreAJourCompteur();
};

function sauvegarderPanier() {
  localStorage.setItem("panier_berska", JSON.stringify(panier));
}

function ajouterAuPanier(id, nom, prix) {
  panier = JSON.parse(localStorage.getItem("panier_berska")) || [];
  let existe = panier.find((item) => item.id === id);
  if (existe) {
    existe.qte++;
  } else {
    panier.push({ id: id, nom: nom, prix: prix, qte: 1 });
  }
  sauvegarderPanier();
  mettreAJourCompteur();
  alert("Article ajouté au panier !");
}

function mettreAJourCompteur() {
  panier = JSON.parse(localStorage.getItem("panier_berska")) || [];
  let totalQte = 0;
  panier.forEach((item) => (totalQte += item.qte));

  let badge = document.getElementById("nb-articles");
  if (badge) badge.innerText = totalQte;

  try {
    if (window.parent && window.parent !== window) {
      let parentBadge = window.parent.document.getElementById("nb-articles");
      if (parentBadge) parentBadge.innerText = totalQte;
    }
  } catch (e) {}
}

function ouvrirPanou() {
  panier = JSON.parse(localStorage.getItem("panier_berska")) || [];
  let liste = document.getElementById("liste-panier");
  let total = 0;
  liste.innerHTML = "";

  if (panier.length === 0) {
    liste.innerHTML = "<p>Votre panier est vide.</p>";
    document.getElementById("btn-passer-cmd").style.display = "none";
  } else {
    document.getElementById("btn-passer-cmd").style.display = "inline-block";
    panier.forEach((item, index) => {
      total += item.prix * item.qte;
      liste.innerHTML += `
                <div class="ligne-panier">
                    <span>${item.nom} (x${item.qte})</span>
                    <span>${(item.prix * item.qte).toFixed(2)} € 
                    <button type="button" onclick="supprimerArticle(${index})">X</button></span>
                </div>
            `;
    });
  }

  document.getElementById("total-panier").innerText = total.toFixed(2);
  document.getElementById("panou-modal").style.display = "flex";
}

function supprimerArticle(index) {
  panier = JSON.parse(localStorage.getItem("panier_berska")) || [];
  panier.splice(index, 1);
  sauvegarderPanier();
  mettreAJourCompteur();
  ouvrirPanou();
}

function fermerPanou() {
  document.getElementById("panou-modal").style.display = "none";
  document.getElementById("form-client").style.display = "none";
}

function afficherFormulaire() {
  document.getElementById("form-client").style.display = "block";
}

function validerCommande() {
  let nom = document.getElementById("nom").value.trim();
  let prenom = document.getElementById("prenom").value.trim();
  let tel = document.getElementById("tel").value.trim();
  let adresse = document.getElementById("adresse").value.trim();

  if (panier.length === 0) {
    alert("Votre panier est vide !");
    return false;
  }
  if (nom === "" || prenom === "") {
    alert("Veuillez saisir votre nom et prénom !");
    return false;
  }
  if (!/^[0-9]{8}$/.test(tel)) {
    alert("Numéro de téléphone invalide (8 chiffres obligatoires) !");
    return false;
  }
  if (adresse.length < 5) {
    alert("Veuillez entrer une adresse valide !");
    return false;
  }

  document.getElementById("articles_json").value = JSON.stringify(panier);
  return true;
}
function viderPanier() {
  if (confirm("Voulez-vous vraiment vider tout le panier ?")) {
    localStorage.removeItem("panier_berska");
    panier = [];
    mettreAJourCompteur();
    document.getElementById("form-client").style.display = "none";
    ouvrirPanou();
  }
}
