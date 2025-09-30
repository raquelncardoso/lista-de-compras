document.addEventListener('DOMContentLoaded', function () {
  const inputItem = document.getElementById('input-item');
  const botaoAdicionar = document.getElementById('adicionar-item');
  const lista = document.getElementById('lista-de-compras');

  botaoAdicionar.addEventListener('click', function () {
    const texto = inputItem.value.trim();

    if (texto === '') {
      alert('Digite um item válido.');
      return;
    }

    // Cria o elemento <li>
    const li = document.createElement('li');

    // Cria o container do checkbox e texto
    const divContainer = document.createElement('div');
    divContainer.classList.add('lista-item-container');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';

    const itemTexto = document.createElement('p');
    itemTexto.textContent = texto;

    divContainer.appendChild(checkbox);
    divContainer.appendChild(itemTexto);

    // Cria a data atual
    const dataTexto = document.createElement('p');
    dataTexto.classList.add('texto-data');

    const agora = new Date();
    const dataFormatada = agora.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    const horaFormatada = agora.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });

    dataTexto.textContent = `${dataFormatada} às ${horaFormatada}`;

    // Monta o <li> com conteúdo
    li.appendChild(divContainer);
    li.appendChild(dataTexto);

    lista.appendChild(li);

    inputItem.value = '';
  });
});