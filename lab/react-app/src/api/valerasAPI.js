const URL = "";
const BASE_ROUTE = "/api/Valera";

const getValeraRoute = () =>
  window.location.pathname.startsWith("/api/valera/my")
    ? `${BASE_ROUTE}/my`
    : BASE_ROUTE;

function request(endpoint, options = {}) {
  const url = `${URL}${endpoint}`;
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  if (config.body && typeof config.body === "object") {
    config.body = JSON.stringify(config.body);
  }

  return fetch(url, config)
    .then((response) => {
      if (!response.ok) {
        return response
          .json()
          .catch(() => ({}))
          .then((errorData) => {
            throw new Error(
              errorData.message || `Ошибка сервера: ${response.status}`,
            );
          });
      }
      if (response.status === 204) {
        return null;
      }
      return response.json();
    })
    .catch((error) => {
      console.error(
        `API Error [${options.method || "GET"} ${endpoint}]:`,
        error.message,
      );
      throw error;
    });
}

export const api = {
  getValeras: () => request(getValeraRoute()),
  getValeraById: (id) => request(`${getValeraRoute()}/${id}`),

  createValera: (valeraData) =>
    request(`${BASE_ROUTE}`, {
      method: "POST",
      body: valeraData,
    }),

  registerUser: (userData) =>
    request("/api/auth/register", {
      method: "POST",
      body: userData,
    }),

  loginUser: (userData) =>
    request("/api/auth/login", {
      method: "POST",
      body: userData,
    }),

  deleteUser: (id) =>
    request(`${BASE_ROUTE}/${id}`, {
      method: "DELETE",
    }),

  workValera: (id) =>
    request(`${getValeraRoute()}/${id}/Work`, {
      method: "PUT",
    }),
  meditateValera: (id) =>
    request(`${getValeraRoute()}/${id}/Meditate`, {
      method: "PUT",
    }),
  drinkAndWatchSerialValera: (id) =>
    request(`${getValeraRoute()}/${id}/DrinkAndWatchSerial`, {
      method: "PUT",
    }),
  goBarValera: (id) =>
    request(`${getValeraRoute()}/${id}/GoBar`, {
      method: "PUT",
    }),
  drinkWithMarginalsValera: (id) =>
    request(`${getValeraRoute()}/${id}/DrinkWithMarginals`, {
      method: "PUT",
    }),
  singInMetroValera: (id) =>
    request(`${getValeraRoute()}/${id}/SingInMetro`, {
      method: "PUT",
    }),
  sleepValera: (id) =>
    request(`${getValeraRoute()}/${id}/Sleep`, {
      method: "PUT",
    }),
};
