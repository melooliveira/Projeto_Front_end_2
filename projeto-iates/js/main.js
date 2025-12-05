$(document).ready(function() {

    $('#btn-enviar').click(function(event) {
        event.preventDefault(); 

        var nomeDigitado = $('#nome').val();
        var emailDigitado = $('#email').val();
        var mensagemDigitada = $('#msg').val();

        var mensagem = {
            nome: nomeDigitado,
            email: emailDigitado,
            mensagem: mensagemDigitada
        };

        inserirMensagem(mensagem);

        alert("Mensagem enviada com sucesso!");
        $('#nome').val('');
        $('#email').val('');
        $('#msg').val('');
    });


    $('#btn-entrar').click(function(event) {
        event.preventDefault();

        var emailLogin = $('#email-login').val();
        var senhaLogin = $('#senha-login').val();

        var objLoginSenha = {
            email: emailLogin,
            senha: senhaLogin
        };

        var loginValido = validarUsuario(objLoginSenha);

        if (loginValido == true) {
            window.location.href = "mensagens.html";
        } else {
            alert("E-mail e Senha inválidos");
        }
    });


    if ($('#tabela-mensagens').length > 0) {
        
        var listaMensagens = obterMensagens();
        localStorage.setItem('mensagens_locais', JSON.stringify(listaMensagens));

        var corpoTabela = $('#corpo-tabela');
        corpoTabela.empty(); 

        listaMensagens.forEach(function(msg) {
            var linha = `
                <tr class="nao-lida">
                    <td>${msg.nome}</td>
                    <td>${msg.email}</td>
                    <td>${msg.mensagem}</td>
                    <td>
                        <button class="btn-acao btn-visualizar">Visualizada</button>
                        <button class="btn-acao btn-excluir">Excluir</button>
                    </td>
                </tr>
            `;
            corpoTabela.append(linha);
        });
    }


    $(document).on('click', '.btn-visualizar', function() {
        var confirmacao = confirm("Confirmar que esta mensagem foi visualizada?");
        
        if (confirmacao) {
            var linha = $(this).closest('tr');
            
            linha.removeClass('nao-lida');
            linha.addClass('lida');
        }
    });

    $(document).on('click', '.btn-excluir', function() {
        var confirmacao = confirm("Tem certeza que deseja excluir esta mensagem?");
        
        if (confirmacao) {
            $(this).closest('tr').remove();
        }
    });

});