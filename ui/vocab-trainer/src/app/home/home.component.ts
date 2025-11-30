import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from './../toastr-root.module';

import { VocabService, Vocabulary } from '../../../vocab.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, RouterModule, ToastrRootModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  title = 'Vocabulary Trainer';
  currentYear: number = new Date().getFullYear();
  
  vocabList: Vocabulary[] = [];
  newWord = {
    word: '',
    translation: '',
    example: '',
    category: '',
    language: '',
  };
  editingWordId: number | null = null;

  searchTerm = '';

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService) {}

  ngOnInit(): void {
     this.loadVocabulary();
  }

  loadVocabulary() {
    this.vocabService.getVocabulary().subscribe((data) => {
      this.vocabList = data;
    });
  }

  startEdit(word: Vocabulary) {
    this.editingWordId = word.id;
    this.newWord = { 
      word: word.word,
      translation: word.translation,
      example: word.example ?? '',
      category: word.category ?? '',
      language: word.language_id ?? '',
    };
  }

  updateWord() {
    if (this.editingWordId === null) return;

    this.vocabService.updateWord(this.editingWordId, this.newWord).subscribe(() => {
      this.toastr.success('Word updated!', '');
      this.newWord = { word: '', translation: '', example: '', category: '', language: '' };
      this.editingWordId = null;
      this.loadVocabulary();
    });;
  }

  deleteWord(id: number) {
    this.vocabService.deleteWord(id).subscribe(() => {
      this.toastr.success('Word deleted!', '');
      this.loadVocabulary();
    });
  }

  get filteredVocabList(): Vocabulary[] {
    const term = (this.searchTerm || '').toLowerCase();
    if (!term) return this.vocabList;
    return this.vocabList.filter(v =>
      (v.word || '').toLowerCase().includes(term) ||
      (v.translation || '').toLowerCase().includes(term)
    );
  } 
}
