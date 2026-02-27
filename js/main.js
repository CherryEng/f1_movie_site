'use strict';
{
	window.addEventListener('load', () => {
		const loader = document.getElementById('loading-screen');
		setTimeout(() => {
			loader.classList.add('fade-out');
		}, 2000); // ローディング表示時間（ミリ秒）
	});
	
	const open = document.querySelectorAll('.chara[data-img]');
	const close = document.getElementById('close');
	const modal = document.getElementById('modal');
	const modalImage = document.getElementById('modal_image');
	const body = document.querySelector('body');

	open.forEach(opn => {
		opn.addEventListener('click', () => {
			const imagePath = opn.dataset.img;
			modalImage.src = imagePath;
			modal.style.display = 'flex';
			close.style.display = 'flex';
			body.style.overflow = 'hidden';
		});
	});

	close.addEventListener('click', () => {
		close.style.display = 'none';
		modal.style.display = 'none';
		body.style.overflow = 'visible';
	});
}