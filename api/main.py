from fastapi import FastAPI, Form
import mysql.connector
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()

app=FastAPI()
def get_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        passwd=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def root():
    return {"message": "Vocabulary Trainer API"}

@app.get("/vocabulary")
def get_vocab():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM vocabulary ORDER BY word ASC")
    records = cursor.fetchall()
    cursor.close()
    conn.close()
    return records

@app.post("/vocabulary/add")
def add_word(
    word: str = Form(...),
    translation: str = Form(...),
    example: str = Form(""),
    category: str = Form(""),
    language_id: str = Form(""),
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO vocabulary (word, translation, example, category, language_id) VALUES (%s, %s, %s, %s, %s)",
        (word, translation, example, category, language_id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Word added successfully"}

@app.post("/vocabulary/update")
def update_word(
    id: int = Form(...),
    word: str = Form(...),
    translation: str = Form(...),
    example: str = Form(...),
    category: str = Form(...),
    language_id: str = Form(...),
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        UPDATE vocabulary
        SET word = %s, translation = %s, example = %s, category = %s, language_id = %s
        WHERE id = %s
        """,
        (word, translation, example, category, language_id, id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Word updated successfully"}
          
@app.post("/vocabulary/delete")
def delete_word(id: int = Form(...)):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM vocabulary WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Word deleted successfully"}

@app.get("/vocabulary/quizwords")
def get_quiz_words():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM quiz_questions")
    records = cursor.fetchall()
    cursor.close()
    conn.close()
    return records

@app.post("/vocabulary/mark_known")
def mark_known(id: int = Form(...), correct: bool = Form(...)):
    conn = get_connection()
    cursor = conn.cursor()
    if correct:
        cursor.execute("UPDATE vocabulary SET proficiency = proficiency + 1 WHERE id = %s", (id,))
    else:
        cursor.execute("UPDATE vocabulary SET proficiency = GREATEST(proficiency - 1, 0) WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Proficiency updated"}

@app.get("/vocabulary/{id}")
def get_vocab(id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM vocabulary WHERE id = %s", (id,))
    records = cursor.fetchone()
    cursor.close()
    conn.close()
    return records

@app.get("/vocabulary/filtered-by-category/{id}")
def get_vocab_by_category(id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute(
        """
        SELECT vocabulary.*, categories.id as category_id, categories.name AS category_name
        FROM vocabulary
        JOIN categories ON vocabulary.category = categories.id
        WHERE categories.id = %s
        """,
        (id,)
    )
    records = cursor.fetchall()
    cursor.close()
    conn.close()
    return records


@app.get("/languages")
def get_languages():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM languages")
    records = cursor.fetchall()
    cursor.close()
    conn.close()
    return records

@app.post("/languages/create")
def add_language(
    name: str = Form(...)
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO languages (name)
        VALUES (%s)
        """,
        (name,)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Language added successfully"}

@app.post("/languages/update")
def update_word(
    id: int = Form(...),
    name: str = Form(...),
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        UPDATE languages
        SET name = %s
        WHERE id = %s
        """,
        (name, id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Language updated successfully"}
          
@app.post("/languages/delete")
def delete_word(id: int = Form(...)):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM languages WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Language deleted successfully"}


@app.get("/language/{id}")
def get_vocab(id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM languages WHERE id = %s", (id,))
    records = cursor.fetchone()
    cursor.close()
    conn.close()
    return records

@app.get("/vocab-categories")
def get_languages():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM categories")
    records = cursor.fetchall()
    cursor.close()
    conn.close()
    return records

@app.post("/vocab-categories/create")
def add_language(
    name: str = Form(...)
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO categories (name)
        VALUES (%s)
        """,
        (name,)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Category added successfully"}

@app.post("/vocab-categories/update")
def update_word(
    id: int = Form(...),
    name: str = Form(...),
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        UPDATE categories
        SET name = %s
        WHERE id = %s
        """,
        (name, id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Category updated successfully"}
          
@app.post("/vocab-categories/delete")
def delete_word(id: int = Form(...)):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM categories WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Category deleted successfully"}


@app.get("/vocab-categories/{id}")
def get_vocab(id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM categories WHERE id = %s", (id,))
    records = cursor.fetchone()
    cursor.close()
    conn.close()
    return records

@app.get("/quiz-questions")
def get_quiz_questions():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM quiz_questions")
    records = cursor.fetchall()
    cursor.close()
    conn.close()
    return records


@app.post("/quiz-questions/create")
def create_quiz_question(
    word: str = Form(...),
    translation: str = Form(...),
    example: str = Form(''),
    category: str = Form(''),
    proficiency: int = Form(0),
    language_id: int = Form(...)
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        INSERT INTO quiz_questions (word, translation, example, category, proficiency, language_id)
        VALUES (%s, %s, %s, %s, %s, %s)
        """,
        (word, translation, example, category, proficiency, language_id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Quiz question created successfully"}


@app.post("/quiz-questions/update")
def update_quiz_question(
    id: int = Form(...),
    word: str = Form(...),
    translation: str = Form(...),
    example: str = Form(''),
    category: str = Form(''),
    proficiency: int = Form(0),
    language_id: int = Form(...)
):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        """
        UPDATE quiz_questions
        SET word = %s, translation = %s, example = %s, category = %s, proficiency = %s, language_id = %s
        WHERE id = %s
        """,
        (word, translation, example, category, proficiency, language_id, id)
    )
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Quiz question updated successfully"}


@app.post("/quiz-questions/delete")
def delete_quiz_question(id: int = Form(...)):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM quiz_questions WHERE id = %s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return {"message": "Quiz question deleted successfully"}


@app.get("/quiz-questions/{id}")
def get_single_quiz_question(id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM quiz_questions WHERE id = %s", (id,))
    record = cursor.fetchone()
    cursor.close()
    conn.close()
    return record