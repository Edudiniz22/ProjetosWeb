const STORAGE_KEY = 'users';

const userForm = document.getElementById('userForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const userList = document.getElementById('userList');
const clearButton = document.getElementById('clearButton');
const deleteAllButton = document.getElementById('deleteAllButton');
const searchInput = document.getElementById('search');

function getUsers() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function formatDate(date) {
  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  }).format(date);
}

function createUserItem(user, index) {
  const li = document.createElement('li');
  li.className = 'user-item';

  const info = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = user.name;
  const email = document.createElement('span');
  email.textContent = user.email;
  const date = document.createElement('span');
  date.className = 'user-meta';
  date.textContent = `Cadastrado em ${user.date}`;

  info.appendChild(title);
  info.appendChild(email);
  info.appendChild(date);

  const actions = document.createElement('div');
  actions.className = 'user-actions';

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.textContent = 'Excluir';
  removeButton.addEventListener('click', () => removeUser(index));

  actions.appendChild(removeButton);
  li.appendChild(info);
  li.appendChild(actions);

  return li;
}

function renderUsers(filter = '') {
  const users = getUsers();
  const normalizedFilter = filter.trim().toLowerCase();
  userList.innerHTML = '';

  const filteredUsers = users.filter(user => {
    if (!normalizedFilter) return true;
    return user.name.toLowerCase().includes(normalizedFilter)
      || user.email.toLowerCase().includes(normalizedFilter);
  });

  if (filteredUsers.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'Nenhum usuário encontrado.';
    userList.appendChild(empty);
    return;
  }

  filteredUsers.forEach(user => {
    const index = users.indexOf(user);
    const li = createUserItem(user, index);
    userList.appendChild(li);
  });
}

function clearForm() {
  userForm.reset();
  nameInput.focus();
}

function addUser(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || !email) {
    alert('Por favor, preencha nome e e-mail antes de cadastrar.');
    return;
  }

  const users = getUsers();
  users.push({
    name,
    email,
    date: formatDate(new Date())
  });

  saveUsers(users);
  renderUsers(searchInput.value);
  clearForm();
}

function removeUser(index) {
  if (!confirm('Deseja realmente excluir este usuário?')) {
    return;
  }

  const users = getUsers();
  users.splice(index, 1);
  saveUsers(users);
  renderUsers(searchInput.value);
}

function removeAllUsers() {
  if (!confirm('Deseja realmente excluir todos os usuários?')) {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
  renderUsers(searchInput.value);
}

userForm.addEventListener('submit', addUser);
clearButton.addEventListener('click', clearForm);
deleteAllButton.addEventListener('click', removeAllUsers);
searchInput.addEventListener('input', () => renderUsers(searchInput.value));

renderUsers();
