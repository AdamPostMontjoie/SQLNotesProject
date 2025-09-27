CREATE DATABASE pernnotes;

CREATE TABLE note(
    note_id SERIAL PRIMARY KEY,
    description VARCHAR(255)
);

SELECT * FROM note

CREATE TABLE comments (
    comment_id SERIAL PRIMARY KEY,
    comment_text VARCHAR(255) NOT NULL,
    note_id INT,
    CONSTRAINT fk_note
        FOREIGN KEY(note_id)
        REFERENCES note(note_id)
        ON DELETE CASCADE;
);