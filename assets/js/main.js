document.addEventListener('DOMContentLoaded', () => {

    function addToCart(name, price, image) {
        let cart = JSON.parse(localStorage.getItem("cart") || "[]");

        let existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({ name, price, image, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));


        const cartButton = document.getElementById("cartButton");
        cartButton.classList.add("cart-pulse");
        setTimeout(() => cartButton.classList.remove("cart-pulse"), 300);
    }

    document.querySelectorAll('.Compra').forEach(button => { 
        button.addEventListener('click', (event) => {
            event.preventDefault();

            const card = event.currentTarget.closest('.produto');
            const name = card.querySelector('h5').textContent.trim();
            const price = card.querySelector('.preco').textContent.trim();
            const image = card.querySelector('img').src;

            addToCart(name, price, image);

            alert('Produto adicionado ao carrinho!');
        });
    });

    const cartButton = document.getElementById("cartButton");
    if (cartButton) {
        cartButton.addEventListener("click", () => {
            window.location.href = "carrinho.html";
        });
    }
});
$(document).ready(function () {


    $(".Banner").hide().fadeIn(1200);


    $(".produto").hover(
        function () {
            $(this).css({
                transform: "scale(1.05)",
                transition: "0.3s"
            });
        },
        function () {
            $(this).css({
                transform: "scale(1)",
                transition: "0.3s"
            });
        }
    );



    $(".Compra").click(function () {
        let botao = $(this);

        botao.text("ADICIONADO!");
        botao.addClass("btn-success").removeClass("btn-primary");

        botao.animate({ opacity: 0.5 }, 200)
             .animate({ opacity: 1 }, 200);

        setTimeout(() => {
            botao.text("ADICIONAR AO CARRINHO");
            botao.removeClass("btn-success");
        }, 1500);
    });



    $("body").append(`
        <div id="carrinhoSidebar">
            <h4>Carrinho</h4>
            <p>Ainda vazio...</p>
        </div>
    `);

    $("#carrinhoSidebar").css({
        width: "300px",
        height: "100vh",
        background: "#0a0f2d",
        color: "white",
        padding: "20px",
        position: "fixed",
        top: "0",
        right: "-300px",
        transition: "0.4s",
        boxShadow: "0 0 15px rgba(0,0,0,0.6)",
        zIndex: 9999
    });


    $("#cartButton").click(function () {
        $("#carrinhoSidebar").css("right", "0");
    });


    $(document).mouseup(function (e) {
        let sidebar = $("#carrinhoSidebar");
        if (!sidebar.is(e.target) && sidebar.has(e.target).length === 0) {
            sidebar.css("right", "-300px");
        }
    });


  
    $(".search-box input").focus(function () {
        $(this).animate({ width: "260px" }, 300);
    });

    $(".search-box input").blur(function () {
        $(this).animate({ width: "180px" }, 300);
    });



    $(".produto").css("transition", "0.3s");

    $(".produto").hover(
        function () {
            $(this).css("box-shadow", "0 0 20px #3ba3ff");
        },
        function () {
            $(this).css("box-shadow", "none");
        }
    );

});

$(document).ready(function () {
    $(".search-box input").on("keyup", function () {
        let valor = $(this).val().toLowerCase();

        $(".produto").filter(function () {
            $(this).toggle($(this).text().toLowerCase().indexOf(valor) > -1);
        });
    });
});
document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("popupInfo");
    const popupText = document.getElementById("popupText");

    const textos = {
        contato: "📞 Atendimento:\nEmail: gamemania@gmail.com\nTelefone: (13) 12345-6789\nFacebook: @gamemania\nInstagram: @gamemania\nX(Twitter): @gamemania",
        sobre: "A GameMania é uma empresa criada por Ricardo e Luiz na cidade de Santos, especializada na venda de componentes e acessórios para gamers. Focada em oferecer produtos de alta performance e qualidade, a GameMania atende a todos os entusiastas de tecnologia e jogos eletrônicos, com um portfólio que inclui placas de vídeo, processadores, teclados mecânicos, mouses de precisão e muito mais. Com um atendimento personalizado e uma forte presença no mercado local, a empresa se destaca pela paixão dos seus fundadores e pela busca incessante por inovação no universo gamer."
    };

    document.querySelectorAll(".footer-popup").forEach(element => {
        element.addEventListener("mouseenter", () => {
            const tipo = element.getAttribute("data-popup");
            popupText.innerText = textos[tipo];
            popup.style.display = "block";
        });

        element.addEventListener("mouseleave", () => {
            popup.style.display = "none";
        });
    });
});
