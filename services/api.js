const BASE_URL = 'http://blackntt.net:88/api/v1';

// 🎬 GET movies
export const getMovies = async () => {
  const res = await fetch('https://reactnative.dev/movies.json');
  const json = await res.json();

  // 🎬 map thêm ảnh cho từng phim
  const movies = json.movies.map((movie, index) => ({
    ...movie,
    image: getMovieImage(index), // thêm field image
  }));

  return movies;
};

// 👉 API ảnh riêng
const getMovieImage = (index) => {
  const images = [
    'https://cdn.displate.com/artwork/270x380/2025-04-07/ee2fc70d82d7b4f906d2b50b4f77f6a6_11b1e5be857d6a935815bc7ab915b29d.jpg',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1vJMTyyB11VCpk9-fTxZGyx8iBmbjR0483g&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfSjSWOCaw5dnDL2GT1zFd9RMCgUGw5Q2Cfg&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_bTru3smhD-EqL3DlDzuUBrkFW7aEW9qQ9Q&s',
    'https://m.media-amazon.com/images/I/91JnoM0khKL._AC_UF1000,1000_QL80_.jpg',
  ];

  return images[index % images.length];
};

// GET by id
export const getEmployeeById = async (id) => {
  const response = await fetch(`${BASE_URL}/employee/${id}`);
  return response.json();
};

// POST
export const createEmployee = async (data) => {
  const response = await fetch(`${BASE_URL}/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

// PUT
export const updateEmployee = async (id, data) => {
  const response = await fetch(`${BASE_URL}/update/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  return response.json();
};

// DELETE
export const deleteEmployee = async (id) => {
  const response = await fetch(`${BASE_URL}/delete/${id}`, {
    method: 'DELETE',
  });

  return response.json();
};