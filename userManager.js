import { validateEmail, validatePhone, validateUserName } from './validations.js';

const divParent = document.getElementById('users');

export function getFormData(name) {
	return new Promise((resolve) => {
		const form = document.getElementById('myForm');

		form.onsubmit = (event) => {
			event.preventDefault();

			const userPhone = document.getElementById('user-phone').value.trim();
			const userEmail = document.getElementById('user-email').value.trim();

			if (validatePhone(userPhone) && validateEmail(userEmail)) {
				document.getElementById('main').removeChild(document.getElementById('addPopup'));

				resolve({
					name,
					id: Date.now(),
					phone: userPhone,
					email: userEmail,
				});
			}
		};
	});
}

export function addUsers(users) {
	divParent.innerHTML = '';

	users.forEach((currentUser) => {
		const user = JSON.parse(currentUser);
		const ul = document.createElement('ul');
		ul.classList.add('user');

		ul.innerHTML = `
			<li>${user.name}</li>
			<li>${user.id}</li>
			<li>${user.phone}</li>
			<li>${user.email}</li>
		`;

		divParent.appendChild(ul);
	});
}

export function removeUser(user) {
	localStorage.removeItem(user);
	addUsers(Object.values(localStorage));
}

export function getUpdateData(user) {
	return new Promise((resolve) => {
		const form = document.getElementById('updateForm');

		form.onsubmit = (event) => {
			event.preventDefault();

			const userName = document.getElementById('input-name').value.trim() || user.name;
			const userPhone = document.getElementById('inputPhone').value.trim() || user.phone;
			const userEmail = document.getElementById('inputEmail').value.trim() || user.email;

			const isValidName =
				userName === user.name || validateUserName(userName, Object.keys(localStorage));

			if (!isValidName) {
				document.getElementById('errorMessageName').textContent = 'Nome inválido';
				return;
			}

			if (validatePhone(userPhone) && validateEmail(userEmail)) {
				const popup = document.getElementById('updatePopup');
				if (popup) document.getElementById('main').removeChild(popup);

				resolve({
					name: userName,
					id: user.id,
					phone: userPhone,
					email: userEmail,
				});
			}
		};
	});
}

export function updateUser(newData, oldData) {
	if (newData.name !== oldData.name) {
		localStorage.removeItem(oldData.name);
	}
	localStorage.setItem(newData.name, JSON.stringify(newData));
	addUsers(Object.values(localStorage));
}
