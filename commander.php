<?php
$conn = mysqli_connect("localhost", "root", "", "vetements");

if (!$conn) {
    die("Erreur de connexion : " . mysqli_connect_error());
}

if (isset($_POST['articles_json'])) {
    $articles = json_decode($_POST['articles_json'], true);
    $nom = htmlspecialchars($_POST['nom']);
    $prenom = htmlspecialchars($_POST['prenom']);
    $erreur_stock = false;

    // 1. Vérifier si chaque article est disponible en stock suffisant
    foreach ($articles as $item) {
        $id = intval($item['id']);
        $qte = intval($item['qte']);

        $res = mysqli_query($conn, "SELECT nom, stock FROM articles WHERE id = $id");
        $row = mysqli_fetch_assoc($res);

        if (!$row || $row['stock'] < $qte) {
            $erreur_stock = true;
            $dispo = $row ? $row['stock'] : 0;
            $nom_art = $row ? $row['nom'] : $item['nom'];
            echo "<script>
                    alert('Stock insuffisant pour : $nom_art (Disponible : $dispo)');
                    window.history.back();
                  </script>";
            exit();
        }
    }

    // 2. Si tout est disponible, modifier (diminuer) le stock
    if (!$erreur_stock) {
        foreach ($articles as $item) {
            $id = intval($item['id']);
            $qte = intval($item['qte']);
            mysqli_query($conn, "UPDATE articles SET stock = stock - $qte WHERE id = $id");
        }

        echo "<script>
                localStorage.removeItem('panier_berska');
                alert('Merci $prenom $nom ! Votre commande est confirmée et le stock a été mis à jour.');
                window.location.href = 'berska.html';
              </script>";
    }
}

mysqli_close($conn);
?>
