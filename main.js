$(document).ready(function(){

    $('form').on('submit', function(e){
        e.preventDefault();

        // constante que pega o input do usuário
        const nomeNovaTarefa = $('#nome-tarefa').val();

        // constante que cria e armazena um item de lista html vazio
        const novaTarefa = $('<li></li>');

        // pega o nome da nova tarefa e adiciona no item de lista vazio
        $(`<li>${nomeNovaTarefa}</li>`).appendTo(novaTarefa);

        //pega a nova tarefa e adiciona na lista ul do html
        $(novaTarefa).appendTo('div');

        // esvazio o input do usuário
        $('#nome-tarefa').val('');

        // o clique no elemento da lista chama o css e cria linha sobre a tarefa
        $('li').on('click', function(){
            $(this).css({textDecoration: 'line-through'});
        });
    })
})