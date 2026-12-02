# Структура бази даних «Кінокаталог»

## Сутності

| Таблиця | Атрибути | Первинний ключ |
|---|---|---|
| users | id, name, email, password_hash, role | id |
| movies | id, title, description, release_year, rating, poster_url, genre_id | id |
| genres | id, name | id |
| favorites | id, user_id, movie_id | id |

## Зв'язки

| Зв'язок | Тип | Зовнішній ключ |
|---|---|---|
| genres — movies | 1:N | movies.genre_id |
| users — favorites | 1:N | favorites.user_id |
| movies — favorites | 1:N | favorites.movie_id |

## ER-діаграма

```mermaid
erDiagram
    USERS ||--o{ FAVORITES : "додає"
    MOVIES ||--o{ FAVORITES : "міститься"
    GENRES ||--o{ MOVIES : "об'єднує"

    USERS {
        int id PK
        string name
        string email
        string password_hash
        string role
    }

    MOVIES {
        int id PK
        string title
        text description
        int release_year
        decimal rating
        string poster_url
        int genre_id FK
    }

    GENRES {
        int id PK
        string name
    }

    FAVORITES {
        int id PK
        int user_id FK
        int movie_id FK
    }
```