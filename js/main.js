(() => {
	const searchInput = document.getElementById('search-input');
	const uri = 'https://api.github.com/search/repositories?q=';

	fetch('https://api.github.com/search/repositories?q=name').then((response) => {
		return response.json();
	}).then((data) => {
		console.log(data);
	});

	searchInput.addEventListener('keyup', function(event) {
		console.log(this.value);
	});
})();