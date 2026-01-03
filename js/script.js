(() => {
  const postsEl = document.querySelector("[data-posts]");
  const loadMoreBtn = document.querySelector(".posts__more-btn");
  const viewButtons = Array.from(document.querySelectorAll(".view-toggle__btn"));
  const headerEl = document.querySelector(".profile");
  const fromInput = document.getElementById("dateFrom");
  const toInput = document.getElementById("dateTo");

  const allPostsData = [
    { src: "./images/images-1.png", date: "2016-08-09" },
    { src: "./images/images-2.png", date: "2016-08-10" },
    { src: "./images/images-3.png", date: "2016-08-11" },
    { src: "./images/images-4.png", date: "2016-09-01" },
    { src: "./images/images-5.png", date: "2016-09-15" },
    { src: "./images/images-6.png", date: "2016-10-01" },
    { src: "./images/images-7.png", date: "2016-11-04" },
    { src: "./images/images-8.png", date: "2016-12-20" },
    { src: "./images/images-9.png", date: "2017-01-05" },
    { src: "./images/images-10.png", date: "2017-02-10" },
    { src: "./images/images-11.png", date: "2017-03-15" },
    { src: "./images/images-12.png", date: "2017-04-20" },
    { src: "./images/images-13.png", date: "2017-05-25" },
    { src: "./images/images-14.png", date: "2017-06-30" },
    { src: "./images/images-15.png", date: "2017-07-05" },
  ];

  let itemsLimit = 8;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
  };

  const cardTemplate = (post, index) => {
    const displayDate = formatDate(post.date);
    return `
      <article class="post-card">
        <img class="post-card__img" src="${post.src}" alt="Post ${index}" loading="lazy" />
        <div class="post-card__body">
          <div class="post-card__main">
            <div class="post-card__title">Today</div>
            <div class="post-card__meta post-card__meta--left">
              <div class="post-card__stat">
                <span class="post-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M1.5 6.3C1.49991 5.76177 1.6071 5.22893 1.8153 4.73261C2.02351 4.23629 2.32855 3.78644 2.71261 3.40937C3.09667 3.03229 3.55203 2.73555 4.05209 2.53649C4.55215 2.33742 5.08687 2.24003 5.625 2.25C6.26172 2.24662 6.89189 2.3786 7.47374 2.6372C8.05559 2.8958 8.57584 3.27511 9 3.75C9.42416 3.27511 9.94441 2.8958 10.5263 2.6372C11.1081 2.3786 11.7383 2.24662 12.375 2.25C12.9131 2.24003 13.4479 2.33742 13.9479 2.53649C14.448 2.73555 14.9033 3.03229 15.2874 3.40937C15.6714 3.78644 15.9765 4.23629 16.1847 4.73261C16.3929 5.22893 16.5001 5.76177 16.5 6.3C16.5 10.317 11.7157 13.35 9 15.75C6.29025 13.3297 1.5 10.32 1.5 6.3Z" fill="black"/>
                  </svg>
                </span>
                <span class="post-card__count">128</span>
              </div>
              <div class="post-card__stat">
                <span class="post-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M16.5 3C16.5 2.175 15.825 1.5 15 1.5H3C2.175 1.5 1.5 2.175 1.5 3V12C1.5 12.825 2.175 13.5 3 13.5H13.5L16.5 16.5V3Z" fill="black"/>
                  </svg>
                </span>
                <span class="post-card__count">31</span>
              </div>
            </div>
          </div>
          <div class="post-card__side">
            <div class="post-card__date">${displayDate}</div>
            <div class="post-card__meta post-card__meta--right">
              <div class="post-card__stat">
                <span class="post-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M1.5 6.3C1.49991 5.76177 1.6071 5.22893 1.8153 4.73261C2.02351 4.23629 2.32855 3.78644 2.71261 3.40937C3.09667 3.03229 3.55203 2.73555 4.05209 2.53649C4.55215 2.33742 5.08687 2.24003 5.625 2.25C6.26172 2.24662 6.89189 2.3786 7.47374 2.6372C8.05559 2.8958 8.57584 3.27511 9 3.75C9.42416 3.27511 9.94441 2.8958 10.5263 2.6372C11.1081 2.3786 11.7383 2.24662 12.375 2.25C12.9131 2.24003 13.4479 2.33742 13.9479 2.53649C14.448 2.73555 14.9033 3.03229 15.2874 3.40937C15.6714 3.78644 15.9765 4.23629 16.1847 4.73261C16.3929 5.22893 16.5001 5.76177 16.5 6.3C16.5 10.317 11.7157 13.35 9 15.75C6.29025 13.3297 1.5 10.32 1.5 6.3Z" fill="black"/>
                  </svg>
                </span>
                <span class="post-card__count">67</span>
              </div>
              <div class="post-card__stat">
                <span class="post-card__icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M16.5 3C16.5 2.175 15.825 1.5 15 1.5H3C2.175 1.5 1.5 2.175 1.5 3V12C1.5 12.825 2.175 13.5 3 13.5H13.5L16.5 16.5V3Z" fill="black"/>
                  </svg>
                </span>
                <span class="post-card__count">22</span>
              </div>
            </div>
          </div>
          <div class="post-card__footer">
            <div class="post-card__footer-title">Image upload</div>
            <div class="post-card__footer-date">11-04-2016</div>
          </div>
        </div>
      </article>
    `;
  };

  const renderPosts = () => {
    if (!postsEl) return;

    const fromDate = fromInput._flatpickr?.selectedDates[0];
    const toDate = toInput._flatpickr?.selectedDates[0];

    const filtered = allPostsData.filter(post => {
      const postDate = new Date(post.date);
      postDate.setHours(0, 0, 0, 0);
      
      if (fromDate) {
        const start = new Date(fromDate);
        start.setHours(0, 0, 0, 0);
        if (postDate < start) return false;
      }
      if (toDate) {
        const end = new Date(toDate);
        end.setHours(0, 0, 0, 0);
        if (postDate > end) return false;
      }
      return true;
    });

    const showing = filtered.slice(0, itemsLimit);

    if (showing.length === 0) {
      postsEl.innerHTML = `<div class="posts__empty">No posts found</div>`;
      postsEl.style.display = "block";
      if (loadMoreBtn) loadMoreBtn.style.display = "none";
    } else {
      postsEl.style.display = "";
      postsEl.innerHTML = showing.map((p, i) => cardTemplate(p, i + 1)).join("");
      
      if (loadMoreBtn) {
        loadMoreBtn.style.display = filtered.length > itemsLimit ? "block" : "none";
      }
    }
  };

  window.addEventListener("scroll", () => {
    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 0);
    }
  });

  const initDatepicker = () => {
    if (typeof flatpickr !== "function") return;

    const common = {
      allowInput: true,
      dateFormat: "d_m_Y",
      disableMobile: true,
      monthSelectorType: "static",
      prevArrow: "«",
      nextArrow: "»",
      onChange: () => {
        itemsLimit = 8;
        renderPosts();
      }
    };

    flatpickr(fromInput, common);
    flatpickr(toInput, common);

    document.querySelectorAll(".filters__field").forEach((field) => {
      const input = field.querySelector(".filters__input");
      const clearBtn = field.querySelector(".filters__action--clear");
      const calBtn = field.querySelector(".filters__action--calendar");
      const instance = input._flatpickr;

      input.addEventListener("click", () => instance.open());
      clearBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        instance.clear();
        itemsLimit = 8;
        renderPosts();
      });
      calBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        instance.open();
      });
    });
  };

  const setView = (view) => {
    if (!postsEl) return;
    postsEl.classList.toggle("posts__list--grid", view === "grid");
    postsEl.classList.toggle("posts__list--list", view === "list");
    viewButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === view);
    });
  };

  initDatepicker();
  setView("list");
  renderPosts();

  viewButtons.forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      itemsLimit += 4;
      renderPosts();
    });
  }
})();