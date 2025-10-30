// pequeno comportamento: menu mobile, carrinho e formulário simples

document.addEventListener('DOMContentLoaded', () => {
  // ano no footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // menu mobile toggle
  const menuBtn = document.getElementById('menuBtn');
  const mainNav = document.getElementById('mainNav');
  menuBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('show');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  // carrinho simples em memória
  const cartList = document.getElementById('cartList');
  const totalEl = document.getElementById('total');
  const clearBtn = document.getElementById('clearCart');
  let cart = [];

  function formatBRL(v){
    return 'R$ ' + Number(v).toLocaleString('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
  }

  function renderCart(){
    cartList.innerHTML = '';
    let sum = 0;
    cart.forEach((item, i) => {
      const li = document.createElement('li');
      li.textContent = `${item.name} — ${formatBRL(item.price)}`;
      const rm = document.createElement('button');
      rm.textContent = 'X';
      rm.style.marginLeft = '8px';
      rm.addEventListener('click', () => {
        cart.splice(i,1);
        renderCart();
      });
      li.appendChild(rm);
      cartList.appendChild(li);
      sum += Number(item.price);
    });
    totalEl.textContent = formatBRL(sum);
  }

  document.querySelectorAll('.add').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = btn.dataset.price;
      cart.push({name, price});
      renderCart();
    });
  });

  clearBtn.addEventListener('click', () => {
    cart = [];
    renderCart();
  });

  // formulário (simula envio e valida)
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = data.get('nome').trim();
    const email = data.get('email').trim();
    const mensagem = data.get('mensagem').trim();

    if(!nome || !email || !mensagem){
      formMsg.style.color = 'crimson';
      formMsg.textContent = 'Por favor preencha todos os campos.';
      return;
    }

    // simula envio
    formMsg.style.color = 'green';
    formMsg.textContent = 'Mensagem enviada! Obrigado, entraremos em contato em breve.';
    form.reset();

    // em app real, aqui você faria fetch() para um backend / API
  });

});
