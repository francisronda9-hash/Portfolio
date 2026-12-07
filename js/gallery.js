'use strict';

// The gallery uses only images listed in the project's data. Single previews need no paging.
function projectGallery(project) {
  const gallery = document.createElement('div');
  const images = project.gallery;
  const viewer = document.querySelector('#image-viewer');
  const controls = document.querySelector('#gallery-controls');
  let selected = 0;
  gallery.className = 'project-gallery' + (images.length > 1 ? ' multiple' : '');

  function display(index) {
    selected = (index + images.length) % images.length;
    const current = images[selected];
    const image = viewer.querySelector('#gallery-full');
    image.src = current.src;
    image.alt = current.caption;
    viewer.querySelector('#gallery-caption').textContent = current.caption;
    viewer.querySelector('h2').textContent = images.length > 1
      ? project.title + ' · ' + (selected + 1) + ' / ' + images.length : project.title;
  }
  for (const [index, item] of images.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-haspopup','dialog');
    const image = document.createElement('img');
    image.src = item.src;
    image.alt = '';
    button.append(image, document.createTextNode(item.caption));
    button.addEventListener('click',() => {
      display(index);
      controls.hidden = images.length < 2;
      viewer.querySelector('#gallery-prev').onclick = () => display(selected - 1);
      viewer.querySelector('#gallery-next').onclick = () => display(selected + 1);
      viewer.onkeydown = event => {
        if (controls.hidden || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
        event.preventDefault();
        display(selected + (event.key === 'ArrowLeft' ? -1 : 1));
      };
      viewer.showModal();
    });
    gallery.append(button);
  }
  return gallery;
}
