function showMessage() {

    alert(
        "MEVE MIX saytiga xush kelibsiz! 🚀"
    );

}


function buyProduct(product) {

    alert(
        product + " tanlandi! 🛒"
    );

}


function toggleMenu() {

    const nav =
        document.querySelector("nav");


    if (nav.style.display === "flex") {

        nav.style.display = "none";

    } else {

        nav.style.display = "flex";

        nav.style.flexDirection =
            "column";

        nav.style.position =
            "absolute";

        nav.style.top =
            "80px";

        nav.style.right =
            "20px";

        nav.style.background =
            "#15151c";

        nav.style.padding =
            "20px";

        nav.style.borderRadius =
            "15px";
    }

}