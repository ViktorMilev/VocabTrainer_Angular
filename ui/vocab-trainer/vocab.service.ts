import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Vocabulary {
    id: number;
    category_id: number;
    word: string;
    translation: string;
    example?: string;
    category?: string;
    language_id?: string;
    proficiency?: string;
}

export interface Category {
    id: number;
    name: string;
}

export interface Language {
    id: number;
    name: string;
}

export interface QuizQuestion {
    id: number;
    language_id: number;
    language_name: string;
    word: string;
    translation: string;
    example: string;
    category: string;
    proficiency: number;
}

@Injectable({
    providedIn: 'root'
})

export class VocabService {
    private apiUrl = 'http://localhost:8000/';

    constructor(private http: HttpClient) {}

    getVocabulary(): Observable<Vocabulary[]> {
        return this.http.get<Vocabulary[]>(this.apiUrl + 'vocabulary');
    }

    getVocabularyById(id: number): Observable<Vocabulary> {
        return this.http.get<Vocabulary>(`${this.apiUrl}vocabulary/${id}`)
    }

    getVocabularyByCategory(id: number): Observable<Vocabulary[]> {
        return this.http.get<Vocabulary[]>(`${this.apiUrl}vocabulary/filtered-by-category/${id}`);
    }

    getCategories(): Observable<Category[]> {
        return this.http.get<Category[]>(this.apiUrl + 'vocab-categories');
    }

    getLanguages(): Observable<Language[]> {
        return this.http.get<Language[]>(this.apiUrl + 'languages');
    }

    getCategoryById(id: number): Observable<Language> {
        return this.http.get<Language>(`${this.apiUrl}vocab-categories/${id}`)
    }

    getLanguageById(id: number): Observable<Language> {
        return this.http.get<Language>(`${this.apiUrl}language/${id}`)
    }

    addWord(wordData: any) {
        const formData = new FormData();
        for (const key in wordData) {
            formData.append(key, wordData[key]);
        }
        return this.http.post(this.apiUrl + 'vocabulary/add', formData);
    }

    updateWord(id: number, data: any) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'vocabulary/update', formData);
    }

    deleteWord(id: number) {
        const formData = new FormData();
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'vocabulary/delete', formData);
    }

    getQuizWords() {
        return this.http.get<Vocabulary[]>(this.apiUrl + 'vocabulary/quizwords');
    }

    markKnown(id: Number, correct: boolean) {
        const formData = new FormData();
        formData.append('id', id.toString());
        formData.append('correct', String(correct));
        return this.http.post(this.apiUrl + 'vocabulary/mark_known', formData);
    }

    addCategory(id: number, data: any) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'vocab-categories/create', formData);
    }

    addLanguage(id: number, data: any) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'languages/create', formData);
    }

    updateCategory(id: number, data: any) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'vocab-categories/update', formData);
    }

    updateLanguage(id: number, data: any) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'languages/update', formData);
    }

    deleteCategory(id: number) {
        const formData = new FormData();
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'vocab-categories/delete', formData);
    }

    deleteLanguage(id: number) {
        const formData = new FormData();
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'languages/delete', formData);
    }

    getQuizQuestions(): Observable<QuizQuestion[]> {
        return this.http.get<QuizQuestion[]>(this.apiUrl + 'quiz-questions');
    }

    deleteQuizQuestion(id: number): Observable<any> {
        const formData = new FormData();
        formData.append('id', id.toString());
        return this.http.post(this.apiUrl + 'quiz-questions/delete', formData);
    }
    
    addQuizQuestion(data: any): Observable<any> {
        return this.http.post(this.apiUrl + 'quiz-questions/create', data);
    }

    updateQuizQuestion(data: any): Observable<any> {
        return this.http.post(this.apiUrl + 'quiz-questions/update', data);
    }
    
    getQuizQuestion(id: number): Observable<QuizQuestion> {
        return this.http.get<QuizQuestion>(this.apiUrl + 'quiz-questions/' + id);
    }
}