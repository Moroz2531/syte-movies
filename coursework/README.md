Приложение со списком фильмов и сериалов для просмотра

GET:
/api/movies/
/api/movies/show/
/api/serials/
/api/serials/seasons/
/api/season/
/api/season/episode/
/api/all/ (выводит все сериалы и фильмы)

POST:
/api/movies/new/
/api/serials/new/
/api/season/new/
/api/episode/new/

PUT:
/api/movies/change/
/api/serials/change/
/api/season/change/
/api/episode/change/

DELETE:
/api/movies/delete/
/api/serials/delete/
/api/season/delete/
/api/episode/delete/

В качестве хранилища данных:
MinIO
Ffmpeg для разрезки данных по порциям на 5-10 секунд
Хранит (фильмы и сериалы):
- главную иконку
- видео
для фильма:
- описание;
для сериала:
- иконку каждого сезона;
- описание сериала;
- описание сезона;
- описание эпизода;

Авторизация и аутентификация:
Методы POST, PUT и DELETE под админом.
Просмотр (GET) для всех пользователей.
