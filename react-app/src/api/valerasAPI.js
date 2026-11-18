const URL = "";
const BASE_ROUTE = "/api/Valera";

function request(endpoint, options = {}) {
  const url = `${URL}${endpoint}`;

  const headers = {
    "Content-Type": "application/json",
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
  getValeras: () => request(`${BASE_ROUTE}`),
  getValeraById: (id) => request(`${BASE_ROUTE}/${id}`),

  createValera: (valeraData) =>
    request(`${BASE_ROUTE}`, {
      method: "POST",
      body: valeraData,
    }),

  registerUser: (userData) =>
    request(`${BASE_ROUTE}/api/auth/register`, {
      method: "POST",
      body: userData,
    }),

  welcomeUser: (userData) =>
    request(`${BASE_ROUTE}/api/auth/login`, {
      method: "POST",
      body: userData,
    }),

  deleteUser: (id) =>
    request(`${BASE_ROUTE}/${id}`, {
      method: "DELETE",
    }),

  workValera: (id) =>
    request(`${BASE_ROUTE}/${id}/Work`, {
      method: "PUT",
    }),
  meditateValera: (id) =>
    request(`${BASE_ROUTE}/${id}/Meditate`, {
      method: "PUT",
    }),
  drinkAndWatchSerialValera: (id) =>
    request(`${BASE_ROUTE}/${id}/DrinkAndWatchSerial`, {
      method: "PUT",
    }),
  goBarValera: (id) =>
    request(`${BASE_ROUTE}/${id}/GoBar`, {
      method: "PUT",
    }),
  drinkWithMarginalsValera: (id) =>
    request(`${BASE_ROUTE}/${id}/DrinkWithMarginals`, {
      method: "PUT",
    }),
  singInMetroValera: (id) =>
    request(`${BASE_ROUTE}/${id}/SingInMetro`, {
      method: "PUT",
    }),
  sleepValera: (id) =>
    request(`${BASE_ROUTE}/${id}/Sleep`, {
      method: "PUT",
    }),
};
