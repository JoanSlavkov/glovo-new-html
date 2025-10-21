const parseBtn = document.getElementById('parseBtn');
const htmlInput = document.getElementById('htmlInput');
const resultTableBody = document.querySelector('#resultTable tbody');

// Placeholder image for dishes without an image
const NO_IMAGE_PLACEHOLDER = 'https://via.placeholder.com/150?text=No+Image';

parseBtn.addEventListener('click', () => {
  const html = htmlInput.value.trim();
  if (!html) {
    alert('Please paste the fully rendered HTML of a Glovo menu page!');
    return;
  }

  resultTableBody.innerHTML = '<tr><td colspan="2">Parsing HTML...</td></tr>';

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');

    // Select all dish containers (adjust class if needed)
    const dishes = Array.from(doc.querySelectorAll('div.product-row'));

    if (dishes.length === 0) {
      resultTableBody.innerHTML = '<tr><td colspan="2">No dishes found. Make sure you copied fully rendered HTML.</td></tr>';
      return;
    }

    resultTableBody.innerHTML = '';

    dishes.forEach(dish => {
      let name = "Unknown Dish";

      // Try to find the title inside the dish container
      const titleEl = dish.querySelector('h2, h3');
      if (titleEl) name = titleEl.textContent.trim();

      // Find image, if exists
      const imgEl = dish.querySelector('img.product-row__picture[data-test-id="img-formats"]');

      const row = document.createElement('tr');

      const imgCell = document.createElement('td');
      const urlCell = document.createElement('td');
      const urlSpan = document.createElement('span');
      urlSpan.className = 'url-text';

      const img = document.createElement('img');
      if (imgEl && imgEl.src) {
        img.src = imgEl.src;
        urlSpan.textContent = imgEl.src;
      } else {
        img.src = NO_IMAGE_PLACEHOLDER;
        urlSpan.textContent = "no image found";
      }
      img.alt = name;
      imgCell.appendChild(img);

      urlCell.appendChild(urlSpan);
      row.appendChild(imgCell);
      row.appendChild(urlCell);
      resultTableBody.appendChild(row);
    });

  } catch (err) {
    resultTableBody.innerHTML = `<tr><td colspan="2" style="color:red">Error: ${err.message}</td></tr>`;
  }
});



