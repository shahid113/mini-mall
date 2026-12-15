const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? '×' : '☰';
}
const mobile = matchMedia('(max-width:760px)');
function updateMenu() {
  menu.hidden = !mobile.matches;
  toggleMenu(false);
}
updateMenu();
mobile.addEventListener('change', updateMenu);
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', () => toggleMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const demo = document.querySelector('dialog');
if (demo && demo.showModal) {
  const start = document.querySelector('#try');
  const basket = document.querySelector('#basket');
  const task = document.querySelector('#task');
  const total = document.querySelector('#total');
  function choice(label, image, action) {
    const button = document.createElement('button');
    if (image) {
      const icon = new Image();
      icon.alt = '';
      icon.src = 'assets/' + image + '.png';
      button.append(icon);
    }
    button.append(label);
    button.addEventListener('click', () => action(button));
    basket.append(button);
  }
  function round() {
    basket.replaceChildren();
    task.textContent = 'Tap each item to scan it.';
    total.textContent = 'Total $0';
    let sum = 0;
    for (const [item, price] of [['Apple',1], ['Milk',4], ['Cupcake',2]]) {
      choice(item + ' $' + price, item.toLowerCase(), button => {
        button.disabled = true;
        sum += price;
        total.textContent = 'Total $' + sum;
        if (sum === 7) takePayment();
      });
    }
    basket.firstChild.focus();
  }
  function takePayment() {
    basket.replaceChildren();
    task.textContent = 'The total is $7. Your shopper pays $10. How much change do they get?';
    total.textContent = '';
    for (const amount of [2,3,4]) {
      choice('$' + amount, null, button => {
        if (amount !== 3) {
          total.textContent = amount < 3 ? 'A little more. Try again!' : 'A little less. Try again!';
          return;
        }
        task.textContent = 'Exactly $3! Time to pack the basket.';
        total.textContent = '';
        basket.replaceChildren();
        choice('Pack the groceries', 'bag_regular', finish);
        basket.firstChild.focus();
      });
    }
    basket.firstChild.focus();
  }
  function finish() {
    basket.replaceChildren();
    task.textContent = 'Checkout complete! Your shopper is ready to go.';
    choice('Play again', 'star', round);
    basket.firstChild.focus();
  }
  start.hidden = false;
  start.addEventListener('click', () => {
    demo.showModal();
    round();
  });
}
