CREATE DATABASE IF NOT EXISTS vetements CHARACTER SET utf8mb4;
USE vetements;

CREATE TABLE IF NOT EXISTS articles (
    id INT PRIMARY KEY,
    categorie VARCHAR(50),
    genre VARCHAR(20),
    nom VARCHAR(100),
    prix DECIMAL(10, 2),
    stock INT
);

-- Shoes Homme (IDs 1 à 5)
INSERT INTO articles (id, categorie, genre, nom, prix, stock) VALUES
(1, 'shoes', 'homme', 'Sneakers skate semelle épaisse homme', 45.99, 10),
(2, 'shoes', 'homme', 'Baskets volume type skate homme', 45.99, 10),
(3, 'shoes', 'homme', 'Baskets volume type skate homme 2', 45.99, 10),
(4, 'shoes', 'homme', 'Sneakers skate semelle épaisse', 45.99, 10),
(5, 'shoes', 'homme', 'Baskets skate semelle épaisse', 45.99, 10),

-- Jackets Homme (IDs 6 à 9)
(6, 'jackets', 'homme', 'Blouson boxy similicuir capuche', 59.99, 10),
(7, 'jackets', 'homme', 'Blouson similicuir empiècements', 59.99, 10),
(8, 'jackets', 'homme', 'Doudoune 1', 59.99, 10),
(9, 'jackets', 'homme', 'Doudoune 2', 49.99, 10),

-- Pants Homme (IDs 10 à 13)
(10, 'pants', 'homme', 'Jean skater', 39.99, 10),
(11, 'pants', 'homme', 'Jean super baggy', 39.99, 10),
(12, 'pants', 'homme', 'Jean baggy imprimé', 39.99, 10),
(13, 'pants', 'homme', 'Jean 90s straight', 39.99, 10),

-- Shoes Femme (IDs 14 à 16)
(14, 'shoes', 'femme', 'Bottes à talons noires', 55.99, 10),
(15, 'shoes', 'femme', 'Sneakers plateforme femme', 45.99, 10),
(16, 'shoes', 'femme', 'Mocassins vernis', 39.99, 10),

-- Jackets Femme (IDs 17 à 19)
(17, 'jackets', 'femme', 'Veste blazer oversize', 49.99, 10),
(18, 'jackets', 'femme', 'Blouson biker similicuir', 59.99, 10),
(19, 'jackets', 'femme', 'Trench coat beige', 69.99, 10),

-- Pants Femme (IDs 20 à 22)
(20, 'pants', 'femme', 'Jean wide leg taille haute', 35.99, 10),
(21, 'pants', 'femme', 'Pantalon cargo femme', 39.99, 10),
(22, 'pants', 'femme', 'Jean mom fit bleu', 35.99, 10);
