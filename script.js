import { validateUserName, isExistentUser } from './validations.js';
import { showAddPopup, showRemovePopup, showUpdatePopup } from './popups.js';
import { getFormData, addUsers, removeUser, getUpdateData, updateUser } from './userManager.js';

const inputName = document.getElementById('inputName');
const errorMessage = document.getElementById('errorMessage-name');

const getUserName = () => inputName.value.trim().toLowerCase();
const setError = (msg) => (errorMessage.textContent = msg || '');

document.addEventListener('DOMContentLoaded', () => {
	addUsers(Object.values(localStorage));
});

document.getElementById('add-user').addEventListener('click', async () => {
	const userName = getUserName();

	try {
		if (!validateUserName(userName, Object.keys(localStorage))) {
			if (isExistentUser(userName, Object.keys(localStorage))) {
				throw 'Nome já utilizado';
			} else if (userName == '') {
				throw 'Preencha o campo';
			} else {
				throw 'Nome inválido';
			}
		}

		setError('');
		inputName.value = '';

		showAddPopup(userName);
		const data = await getFormData(userName);

		localStorage.setItem(data.name, JSON.stringify(data));
		addUsers(Object.values(localStorage));
	} catch (error) {
		setError(error);
	}
});

document.getElementById('remove-user').addEventListener('click', () => {
	const userName = getUserName();

	if (!userName) {
		return setError('Preencha o campo');
	}

	if (!isExistentUser(userName, Object.keys(localStorage))) {
		return setError('Nome não encontrado');
	}

	setError('');
	inputName.value = '';
	showRemovePopup(userName);

	document.getElementById('remove-yes').addEventListener('click', () => {
		removeUser(userName);
	});
});

document.getElementById('update-user').addEventListener('click', async () => {
	const userName = getUserName();

	try {
		if (!userName) throw 'Preencha o campo';
		if (!isExistentUser(userName, Object.keys(localStorage))) throw 'Nome não encontrado';

		setError('');
		inputName.value = '';

		const originalData = JSON.parse(localStorage.getItem(userName));
		showUpdatePopup(originalData);

		const newData = await getUpdateData(originalData);
		updateUser(newData, originalData);
	} catch (err) {
		setError(err);
	}
});
