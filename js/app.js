const movies = [
  {
    title: "Mai",
    year: 2024,
    poster: "images/tet.jpg",
    description:
      "Phim Mai kể về hành trình vươn lên của một cô gái trẻ với nhiều thử thách và khát vọng. Phim do Trấn Thành đạo diễn và sản xuất.",
    director: "Trấn Thành",
    actors: "Phương Lan, Tuấn Trần, Trấn Thành",
    genres: ["Tâm lý", "Lãng mạn", "Gia đình"],
    rating: 8.5,
  },
  {
    title: "Dexter",
    year: 2006,
    poster: "images/dexter.jpg",
    description:
      "Dexter Morgan là một nhân viên phân tích hiện trường vụ án máu nhưng đồng thời là một kẻ giết người hàng loạt nhắm vào những tên tội phạm.",
    director: "James Manos Jr.",
    actors: "Michael C. Hall, Jennifer Carpenter",
    genres: ["Tội phạm", "Kinh dị", "Hồi hộp"],
    rating: 8.6,
  },
  {
    title: "Better Call Saul",
    year: 2015,
    poster: "images/saulgoodman.jpg",
    description:
      "Câu chuyện về Jimmy McGill, một luật sư nhỏ đang cố gắng tạo dựng sự nghiệp và cuối cùng trở thành Saul Goodman.",
    director: "Vince Gilligan",
    actors: "Bob Odenkirk, Rhea Seehorn",
    genres: ["Tội phạm", "Chính kịch"],
    rating: 8.9,
  },
  {
    title: "Jujutsu Kaisen",
    year: 2019,
    poster: "images/jjk.jpg",
    description:
      "Câu chuyện xoay quanh Yuji Itadori, một học sinh trung học có sức mạnh thể chất phi thường. Cuộc sống của cậu thay đổi khi nuốt phải một vật thể bị nguyền rủa - ngón tay của Ryomen Sukuna,.",
    director: "Sunghoo Park",
    actors: "Junya Enoki, Yuichi Nakamura",
    genres: ["Hành động", "Khoa học viễn tưởng", "Phiêu lưu"],
    rating: 8.4,
  },
  {
    title: "Queen of tears",
    year: 2024,
    poster: "images/kimjiwon.png",
    description:
      "Phim kể về câu chuyện tình yêu ly kỳ, hài hước nhưng cũng đầy cảm động của cặp vợ chồng Hong Hae-in (người thừa kế tập đoàn Queens) và Baek Hyun-woo (giám đốc pháp lý của tập đoàn). Sau 3 năm kết hôn đầy ngột ngạt và rạn nứt, một biến cố lớn xảy ra khiến họ bắt đầu tìm lại tình yêu và cùng nhau vượt qua khủng hoảng",
    director: "Jang Young-woo và Kim Hee-won",
    actors: "Kim Soo-hyun, Kim ji won",
    genres: ["Lãng mạn", "Gia đình", "Chính kịch"],
    rating: 9.0,
  },
  {
    title: "Squid Game",
    year: 2023,
    poster: "images/game.jpg",
    description:
      "Một nhóm 456 người đang chìm trong nợ nần và tuyệt vọng được mời tham gia một giải đấu trò chơi trẻ em bí ẩn. Tuy nhiên, họ sớm nhận ra rằng cái giá của sự thất bại là cái chết. Người sống sót cuối cùng sau 6 vòng chơi sẽ nhận được giải thưởng khổng lồ trị giá 45,6 tỷ Won",
    director: "Hwang Dong-hyuk ",
    actors: "Lee Jung-jae, Park Hae-soo",
    genres: ["Khoa học viễn tưởng", "Hành động", "Hồi hộp"],
    rating: 8.8,
  },
  {
    title: "Breaking Bad",
    year: 2008,
    poster: "images/breakingbad.jpg",
    description:
      "Phim kể về Walter White, một giáo viên Hóa học phổ thông hiền lành nhưng đang rơi vào bế tắc vì ung thư phổi giai đoạn cuối và nợ nần. Để đảm bảo tương lai tài chính cho gia đình, ông đã bắt tay với cậu học trò cũ Jesse Pinkman để điều chế và bán ma túy đá (meth). Từ một người thầy mẫu mực, Walter dần biến chất thành một ông trùm tàn nhẫn với biệt danh Mr white",
    director: "Vince Gilligan",
    actors: "Bryan Cranston, Aaron Paul",
    genres: ["Khoa học viễn tưởng", "Chính kịch", "Hồi hộp"],
    rating: 8.7,
  },
  {
    title: "Nụ hôn bạc tỷ",
    year: 2025,
    poster: "images/kiss.jpg",
    description:
      "Phim xoay quanh hai chị em Kiều (Thu Trang) và Vân (Đoàn Thiên Ân) sống tại Đà Lạt. Sau khi Kiều bị một gã lừa đảo lấy mất sạch tiền bạc và ngôi nhà kỷ niệm của gia đình, cô đã cùng em gái bày ra kế hoạch thả thính hai thiếu gia giàu có để kiếm tiền chuộc lại nhà. Từ đây, những tình huống dở khóc dở cười và một vòng xoáy tình yêu bắt đầu..",
    director: "Thu Trang",
    actors: "Đoàn Thiên Ân, Lê Xuân Tiền",
    genres: ["Hài hước", "Chính kịch", "Gia đình"],
    rating: 9.5,
  },
  {
    title: "Doraemon: Nobita và cuộc phiêu lưu vào thế giới trong tranh",
    year: 2025,
    poster: "images/Doraemon.jpg",
    description:
      "Trong khi đang khổ sở với bài tập vẽ tranh, Nobita vô tình nhặt được một mảnh tranh cũ. Nhờ bảo bối của Doraemon, cả nhóm đã bước vào Artoria — một vương quốc xinh đẹp mang phong cách châu Âu thời Trung cổ nằm bên trong bức tranh. Tuy nhiên, nơi đây đang bị đe dọa bởi một thế lực bóng tối muốn xóa sạch sắc màu của thế giới. Nobita cùng các bạn phải sát cánh bên cô gái Claire để chống lại kỵ sĩ hắc ám Isere và cứu lấy vương quốc nghệ thuật này.",
    director: "Wasabi Mizuta",
    actors: "Megumi Ohara,Yumi Kakazu",
    genres: ["Phiêu lưu", "Chính kịch", "Huyền bí"],
    rating: 9.2,
  },
  {
    title: "You kẻ đeo bám",
    year: 2019,
    poster: "images/you.jpg",
    description:
      "Phim theo chân Joe Goldberg, một quản lý hiệu sách có vẻ ngoài tri thức, lịch lãm nhưng thực chất là một kẻ sát nhân biến thái có tâm lý ám ảnh cưỡng chế. Khi phải lòng một ai đó, Joe sẽ sử dụng công nghệ và mạng xã hội để theo dõi mọi ngóc ngách trong cuộc sống của họ, loại bỏ bất cứ ai hoặc bất cứ điều gì cản trở mục tiêu chiếm hữu của mình dưới danh nghĩa tình yêu.",
    director: "Greg Berlanti và Sera Gamble",
    actors: "Penn Badgley, Elizabeth Lai",
    genres: ["Hồi hộp", "Chính kịch, Tâm lý"],
    rating: 8.9,
  },
  {
    title: "Train to Busan",
    year: 1994,
    poster: "images/busan.jpg",
    description: "Cuộc sống của sáu người bạn sống ở Manhattan.",
    director: "David Crane",
    actors: "Jennifer Aniston, Courteney Cox",
    genres: ["Kinh dị", "Hồi hộp"],
    rating: 8.9,
  },
  {
    title: "Nhiệm vụ: bất khả thi: Nghiệp báo cuối cùng",
    year: 2025,
    poster: "images/mission.jpg",
    description:
      "Đây là phần tiếp nối trực tiếp của Nghiệp báo phần 1 (2023) và được xem là chương cuối trong hành trình của Ethan Hunt. Anh cùng nhóm IMF phải chạy đua với thời gian để tìm ra chìa khóa điều khiển Thực Thể (The Entity) — một trí tuệ nhân tạo (AI) đã tiến hóa và có khả năng thao túng toàn cầu. Cuộc đối đầu không chỉ là vũ lực mà còn là sự sống còn của nhân loại trước sự trỗi dậy của công nghệ hắc ám.",
    director: "Christopher McQuarrie",
    actors: "Tom Cruise, Hayley Atwell",
    genres: ["Khoa học viễn tưởng", "Hành động"],
    rating: 8.7,
  },
  {
    title: "Parasite",
    year: 2019,
    poster: "images/parasite.jpg",
    description:
      "Gia đình Kim lợi dụng gia đình Park giàu có để cải thiện cuộc sống của họ.",
    director: "Bong Joon Ho",
    actors: "Song Kang-ho, Lee Sun-kyun",
    genres: ["Chính kịch", "Hài", "Hồi hộp"],
    rating: 8.6,
  },
];

let selectedGenres = [];
let searchTerm = "";
let debounceTimer;

// Khởi tạo ứng dụng
function init() {
  displayMovies();
  setupGenres();
  setupEventListeners();
  loadTheme();
  updateStats();
}

// Hiển thị danh sách phim
function displayMovies(filteredMovies = movies) {
  const container = document.getElementById("moviesContainer");
  const filtered = filteredMovies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesGenre =
      selectedGenres.length === 0 ||
      selectedGenres.some((genre) => movie.genres.includes(genre));
    return matchesSearch && matchesGenre;
  });

  container.innerHTML = filtered
    .map(
      (movie) => `
        <div class="movie-card" onclick="showMovieDetails('${movie.title}')">
            <img src="${movie.poster}" alt="${movie.title}">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p class="year"><i class="far fa-calendar-alt"></i> ${movie.year}</p>
                <div class="genres">
                    ${movie.genres.map((genre) => `<span class="genre-tag">${genre}</span>`).join("")}
                </div>
            </div>
        </div>
    `,
    )
    .join("");

  updateStats(filtered.length);
}

// Thiết lập thể loại
function setupGenres() {
  const genres = [...new Set(movies.flatMap((movie) => movie.genres))];
  const container = document.getElementById("genreList");
  container.innerHTML = genres
    .map(
      (genre) => `
        <div class="genre-item">
            <label>
                <input type="checkbox" value="${genre}">
                <i class="fas fa-tag"></i> ${genre}
            </label>
        </div>
    `,
    )
    .join("");

  container.addEventListener("change", (e) => {
    selectedGenres = [...container.querySelectorAll("input:checked")].map(
      (cb) => cb.value,
    );
    displayMovies();
  });
}

// Thiết lập sự kiện
function setupEventListeners() {
  // Tìm kiếm với debounce
  document.getElementById("searchInput").addEventListener("input", (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      searchTerm = e.target.value;
      displayMovies();
    }, 300);
  });

  // Chuyển đổi theme
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);

  // Đóng modal
  document.querySelector(".close").addEventListener("click", () => {
    document.getElementById("movieModal").style.display = "none";
  });

  // Đóng modal khi click bên ngoài
  window.addEventListener("click", (e) => {
    const modal = document.getElementById("movieModal");
    if (e.target === modal) modal.style.display = "none";
  });
}

// Hiển thị chi tiết phim
function showMovieDetails(title) {
  const movie = movies.find((m) => m.title === title);
  const modal = document.getElementById("movieModal");
  const details = document.getElementById("modalDetails");

  details.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}">
        <div class="modal-text">
            <h2>${movie.title} (${movie.year})</h2>
            <p><strong><i class="fas fa-user-tie"></i> Đạo diễn:</strong> ${movie.director}</p>
            <p><strong><i class="fas fa-users"></i> Diễn viên:</strong> ${movie.actors}</p>
            <p><strong><i class="fas fa-tags"></i> Thể loại:</strong> ${movie.genres.join(", ")}</p>
            <p><strong><i class="fas fa-star"></i> Đánh giá:</strong> <span class="rating">${movie.rating}/10</span></p>
            <p><strong><i class="fas fa-file-alt"></i> Mô tả:</strong> ${movie.description}</p>
        </div>
    `;

  modal.style.display = "block";
}

// Chuyển đổi theme
function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const toggleBtn = document.getElementById("themeToggle");
  const icon = toggleBtn.querySelector("i");
  const text = toggleBtn.querySelector("span");

  if (document.body.classList.contains("dark-mode")) {
    icon.className = "fas fa-sun";
    text.textContent = "Light Mode";
  } else {
    icon.className = "fas fa-moon";
    text.textContent = "Dark Mode";
  }

  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light",
  );
}

// Tải theme từ localStorage
function loadTheme() {
  const savedTheme = localStorage.getItem("theme");
  const toggleBtn = document.getElementById("themeToggle");
  const icon = toggleBtn.querySelector("i");
  const text = toggleBtn.querySelector("span");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    icon.className = "fas fa-sun";
    text.textContent = "Light Mode";
  } else {
    icon.className = "fas fa-moon";
    text.textContent = "Dark Mode";
  }
}

// Cập nhật thống kê
function updateStats(showing = movies.length) {
  document.getElementById("totalMovies").textContent = movies.length;
  document.getElementById("showingMovies").textContent = showing;
}

// Khởi chạy ứng dụng
init();
