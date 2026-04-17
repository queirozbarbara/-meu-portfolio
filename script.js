// Seleciona o formulário pelo ID
const formulario = document.getElementById('meuFormulario');

formulario.addEventListener('submit', function(event) {
    // Impede o recarregamento da página (comportamento padrão do form)
    event.preventDefault();

    const nome = document.getElementById('nome').value;

    // Exibe um alerta personalizado
    alert(`Obrigado pelo contato, ${nome}! Sua mensagem foi simulada com sucesso.`);
    
    // Limpa o formulário
    formulario.reset();
});
