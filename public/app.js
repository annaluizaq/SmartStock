
const API = '/api';
let produtos = [];
let movimentacoes = [];

async function requisicao(url, opcoes = {}) {
  const resposta = await fetch(`${API}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    throw new Error(dados.error || 'Erro na requisição.');
  }

  return dados;
}

function escapar(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, letra => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[letra]);
}

// NAVEGAÇÃO
function mostrarTela(tela) {
  document.querySelectorAll('main section').forEach(secao => {
    secao.hidden = secao.id !== tela;
  });

  atualizarDados();
}

// FORMULÁRIO DE PRODUTO
function mostrarFormularioProduto() {
  document.getElementById('formProduto').hidden = false;
}

function fecharFormularioProduto() {
  document.getElementById('formProduto').hidden = true;
}

// CARREGAR DADOS
async function atualizarDados() {
  try {
    const [p, m] = await Promise.all([
      requisicao('/products'),
      requisicao('/movements')
    ]);

    produtos = Array.isArray(p) ? p : (p.products || p.data || []);
    movimentacoes = Array.isArray(m) ? m : (m.movements || m.data || []);

    atualizarProdutos();
    atualizarMovimentacoes();
    atualizarDashboard();
    atualizarSelectProdutos();

  } catch (erro) {
    console.error(erro);
    alert('Não foi possível carregar os dados. Confira se o servidor e o PostgreSQL estão funcionando.');
  }
}

// TABELA DE PRODUTOS COM EDITAR E EXCLUIR
function criarTabelaProdutos(lista) {
  if (!lista.length) {
    return '<p>Nenhum produto cadastrado.</p>';
  }

  return `
    <table>
      <thead>
        <tr>
          <th>Produto</th>
          <th>Categoria</th>
          <th>Quantidade</th>
          <th>Estoque mínimo</th>
          <th>Preço</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        ${lista.map(p => `
          <tr>
            <td>${escapar(p.name)}</td>
            <td>${escapar(p.category)}</td>
            <td>${p.quantity}</td>
            <td>${p.minimum_stock}</td>
            <td>R$ ${Number(p.price || 0).toFixed(2)}</td>
            <td>
              <button onclick="editarProduto(${Number(p.id)})">
                Editar
              </button>

              <button onclick="excluirProduto(${Number(p.id)})">
                Excluir
              </button>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// EDITAR PRODUTO
async function editarProduto(id) {
  const p = produtos.find(item => Number(item.id) === Number(id));

  if (!p) return;

  const nome = prompt('Nome do produto:', p.name);
  if (nome === null) return;

  const categoria = prompt('Categoria:', p.category);
  if (categoria === null) return;

  const descricao = prompt('Descrição:', p.description || '');
  if (descricao === null) return;

  const quantidade = prompt('Quantidade:', p.quantity);
  if (quantidade === null) return;

  const estoqueMinimo = prompt('Estoque mínimo:', p.minimum_stock);
  if (estoqueMinimo === null) return;

  const preco = prompt('Preço (use ponto para decimais):', p.price);
  if (preco === null) return;

  const produto = {
    name: nome.trim(),
    category: categoria.trim(),
    description: descricao.trim(),
    quantity: Number(quantidade),
    minimum_stock: Number(estoqueMinimo),
    price: Number(preco)
  };

  if (
    !produto.name ||
    !produto.category ||
    !Number.isInteger(produto.quantity) ||
    !Number.isInteger(produto.minimum_stock) ||
    produto.quantity < 0 ||
    produto.minimum_stock < 0 ||
    !Number.isFinite(produto.price) ||
    produto.price < 0
  ) {
    alert('Confira os dados informados.');
    return;
  }

  try {
    await requisicao(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(produto)
    });

    alert('Produto atualizado com sucesso!');
    await atualizarDados();

  } catch (erro) {
    alert(erro.message);
  }
}

// EXCLUIR PRODUTO
async function excluirProduto(id) {
  const confirmar = confirm(
    'Tem certeza que deseja excluir este produto?'
  );

  if (!confirmar) return;

  try {
    await requisicao(`/products/${id}`, {
      method: 'DELETE'
    });

    alert('Produto excluído com sucesso!');
    await atualizarDados();

  } catch (erro) {
    alert(erro.message);
  }
}

// TABELA DE MOVIMENTAÇÕES
function criarTabelaMovimentacoes(lista) {
  if (!lista.length) {
    return '<p>Nenhuma movimentação registrada.</p>';
  }

  return `
    <table>
      <thead>
        <tr>
          <th>Produto</th>
          <th>Tipo</th>
          <th>Quantidade</th>
          <th>Data</th>
        </tr>
      </thead>

      <tbody>
        ${lista.map(m => `
          <tr>
            <td>${escapar(m.product_name || 'Produto')}</td>
            <td>${escapar(m.type)}</td>
            <td>${m.quantity}</td>
            <td>
              ${m.created_at
                ? new Date(m.created_at).toLocaleString('pt-BR')
                : '-'}
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

// DASHBOARD
function atualizarDashboard() {
  document.getElementById('totalProdutos').textContent =
    produtos.length;

  document.getElementById('totalEstoque').textContent =
    produtos.reduce((s, p) => s + Number(p.quantity || 0), 0);

  document.getElementById('estoqueBaixo').textContent =
    produtos.filter(p =>
      Number(p.quantity) <= Number(p.minimum_stock)
    ).length;

  document.getElementById('ultimasMovimentacoes').innerHTML =
    criarTabelaMovimentacoes(movimentacoes.slice(0, 5));

  document.getElementById('relatorioEstoque').innerHTML =
    criarTabelaProdutos(produtos);
}

// PESQUISAR E LISTAR PRODUTOS
function atualizarProdutos() {
  const campo = document.getElementById('pesquisaProduto');
  const termo = campo.value.toLowerCase();

  const filtrados = produtos.filter(p =>
    String(p.name).toLowerCase().includes(termo) ||
    String(p.category).toLowerCase().includes(termo)
  );

  document.getElementById('listaProdutos').innerHTML =
    criarTabelaProdutos(filtrados);
}

// CADASTRAR PRODUTO
async function salvarProduto() {
  const produto = {
    name: document.getElementById('nome').value.trim(),
    category: document.getElementById('categoria').value.trim(),
    description: document.getElementById('descricao').value.trim(),
    quantity: Number(document.getElementById('quantidade').value || 0),
    minimum_stock: Number(document.getElementById('estoqueMinimo').value || 0),
    price: Number(document.getElementById('preco').value || 0)
  };

  if (
    !produto.name ||
    !produto.category ||
    produto.quantity < 0 ||
    produto.minimum_stock < 0 ||
    produto.price < 0
  ) {
    alert('Preencha nome e categoria e informe valores válidos.');
    return;
  }

  try {
    await requisicao('/products', {
      method: 'POST',
      body: JSON.stringify(produto)
    });

    alert('Produto cadastrado com sucesso!');

    document.querySelectorAll('#formProduto input').forEach(c => {
      c.value = '';
    });

    fecharFormularioProduto();
    await atualizarDados();

  } catch (e) {
    alert(e.message);
  }
}

// ATUALIZAR SELECT DE PRODUTOS
function atualizarSelectProdutos() {
  const select = document.getElementById('produtoMovimento');

  select.innerHTML =
    '<option value="">Selecione um produto</option>';

  produtos.forEach(p => {
    select.innerHTML += `
      <option value="${p.id}">
        ${escapar(p.name)}
      </option>
    `;
  });
}

// REGISTRAR MOVIMENTAÇÃO
async function registrarMovimentacao() {
  const movimento = {
    product_id: Number(
      document.getElementById('produtoMovimento').value
    ),
    type: document.getElementById('tipoMovimento').value,
    quantity: Number(
      document.getElementById('quantidadeMovimento').value
    ),
    note: document.getElementById('observacaoMovimento').value.trim()
  };

  if (
    !movimento.product_id ||
    !Number.isInteger(movimento.quantity) ||
    movimento.quantity <= 0
  ) {
    alert('Selecione um produto e informe uma quantidade inteira maior que zero.');
    return;
  }

  try {
    await requisicao('/movements', {
      method: 'POST',
      body: JSON.stringify(movimento)
    });

    alert('Movimentação registrada com sucesso!');

    document.getElementById('quantidadeMovimento').value = '';
    document.getElementById('observacaoMovimento').value = '';

    await atualizarDados();

  } catch (e) {
    alert(e.message);
  }
}

// HISTÓRICO DE MOVIMENTAÇÕES
function atualizarMovimentacoes() {
  document.getElementById('historicoMovimentacoes').innerHTML =
    criarTabelaMovimentacoes(movimentacoes);
}

// INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
  document
    .getElementById('pesquisaProduto')
    .addEventListener('input', atualizarProdutos);

  atualizarDados();
});
