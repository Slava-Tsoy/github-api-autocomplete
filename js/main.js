(() => {
	const debounce = (fn, delay = 0) => {
		let timeout;
		
		return function(...args) {
			clearTimeout(timeout);
			
			timeout = setTimeout(() => fn.apply(this, args), delay);
		};
	};
	const autocomplete = document.getElementById('autocomplete');
	const searchForm = document.getElementById('search-form');
	const searchInput = document.getElementById('search-input');
	const resultList = document.getElementById('result-list');
	const api = {
		uri: searchForm.dataset.uri,
		per_page: searchForm.dataset.per_page
	};

	searchForm.addEventListener('submit', (event) => event.preventDefault());

	let savedRepos = !localStorage.hasOwnProperty('savedRepos') ? [] : JSON.parse(localStorage.savedRepos);
	
	if (savedRepos.length > 0) {
		for (let item of savedRepos) {
			addFromLocalStorage(item);
		}
	}

	function addFromLocalStorage(repo) {
		let card = document.createElement('div');

		card.className = 'card';
		card.innerHTML = `
			<dl class="card__description">
				<dt>Name:</dt>
				<dd>${repo.name}</dd>
				<dt>Owner:</dt>
				<dd>${repo.owner}</dd>
				<dt>Stars:</dt>
				<dd>${repo.stars}</dd>
			</dl>
			<div class="card__delete"></div>
		`;
		card.querySelector('.card__delete').onclick = () => removeRepository(card, repo);

		resultList.appendChild(card);
	}

	function search() {
		try {
			fetch(`${api.uri}name:${this.value}&per_page=${api.per_page}`).then((response) => {
				return response.json();
			}).then((data) => {
				showAutocomplete(data.items);
			});
		} catch (err) {
			console.error('Ошибка запроса:', err);
		}
	}

	function showAutocomplete(items) {
		clearAutocomplete();
		
		if (!items || items.length === 0) return;
		
		let ul = document.createElement('ul');
		
		ul = autocomplete.appendChild(ul);

		for (let item of items) {
			let repo = {
				name: item.name,
				owner: item.owner.login,
				stars: item.stargazers_count
			};
			let li = document.createElement('li');
			li.textContent = repo.name;
			li.addEventListener('click', () => addRepository(repo));
			ul.appendChild(li);
		}

		if (!searchInput.value) clearAutocomplete();
	}

	function clearAutocomplete() {
		autocomplete.innerHTML = '';
	}

	function addRepository(repo) {
		let card = document.createElement('div');

		card.className = 'card';
		card.innerHTML = `
			<dl class="card__description">
				<dt>Name:</dt>
				<dd>${repo.name}</dd>
				<dt>Owner:</dt>
				<dd>${repo.owner}</dd>
				<dt>Stars:</dt>
				<dd>${repo.stars}</dd>
			</dl>
			<div class="card__delete"></div>
		`;
		card.querySelector('.card__delete').onclick = () => removeRepository(card, repo);

		resultList.appendChild(card);
		searchInput.value = '';
		
		savedRepos.push(repo);
		localStorage.setItem('savedRepos', JSON.stringify(savedRepos));

		clearAutocomplete();
	}

	function removeRepository(card, repo) {
		let list = JSON.parse(localStorage.savedRepos);
		list = list.filter(item => item.name !== repo.name);
		localStorage.setItem('savedRepos', JSON.stringify(list));
		card.remove();
	}

	searchInput.addEventListener('input', debounce(search, 300));
})();