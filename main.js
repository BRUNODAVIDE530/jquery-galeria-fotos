$(document).ready(function() {
    // console.log(document.querySelector('header button'));
    // console.log($('#botao-Cancelar'));

    // document.querySelector('header button').addEventListener('click',function() {

    // })

    // $('header button').click(function() {
    //     alert("Expandir formulario")
    // })

    $('header button').click(function() {
        $('form').slideDown();
    })

    $('#botao-Cancelar').click(function(){
        $('form').slideUp();
    })

    $('form').on('submit',function(e) {
        e.preventDefault();
        const enderecoDaNovaImagem = $('#endereco-imagem-nova').val();
        const novoItem = $('<li style="display: none"></li>');
        $(`<img src="${enderecoDaNovaImagem}" />`).appendTo(novoItem);
        $(`
                <div class="overlay-imagem-link">
                <a href="${enderecoDaNovaImagem}" target="_blank" title="Ver imagem em tmanho real">
                    Ver imagem em tamanho real
                </a>
            </div>
        `).appendTo(novoItem);
        $(novoItem).appendTo('ul');
        $(novoItem).fadeIn(1500);
        $('#endereco-imagem-nova').val('')
    })
})
