 function setupCarousel(prevBtnId, nextBtnId, trackId) {
      const btnPrev = document.getElementById(prevBtnId);
      const btnNext = document.getElementById(nextBtnId);
      const track = document.getElementById(trackId);

      btnNext.onclick = () => track.scrollBy({ left: 600, behavior: 'smooth' });
      btnPrev.onclick = () => track.scrollBy({ left: -600, behavior: 'smooth' });
    }

    setupCarousel('prev1', 'next1', 'carousel-track1');
    setupCarousel('prev2', 'next2', 'carousel-track2');
    setupCarousel('prev3', 'next3', 'carousel-track3');
    setupCarousel('prev4', 'next4', 'carousel-track4');

    // Busca simples (filtra no primeiro carrossel)
    const searchInput = document.getElementById('search');
    const searchBtn = document.getElementById('btnSearch');
    const track1 = document.getElementById('carousel-track1',);

    searchBtn.onclick = () => {
      const query = searchInput.value.toLowerCase().trim();
      const cards = track1.querySelectorAll('.card');
      cards.forEach(card => {
        const title = card.querySelector('.title').textContent.toLowerCase();
        card.style.display = title.includes(query) ? '' : 'none';
      });
    };

  