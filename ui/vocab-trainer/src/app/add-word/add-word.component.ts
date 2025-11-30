import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from './../toastr-root.module';

import { Category, Language, VocabService, Vocabulary } from '../../../vocab.service';

@Component({
  selector: 'app-add-word',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './add-word.component.html',
  styleUrl: './add-word.component.css'
})


export class AddWordComponent {
  vocabList: Vocabulary[] = [];
  categoriesList: Category[] = [];
  languagesList: Language[] = [];
  newWord = {
    word: '',
    translation: '',
    example: '',
    category: '1',
    language_id: '1',
  };
  editingWordId: number | null = null;

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService) {}

  ngOnInit(): void {
    this.loadVocabulary();
    this.loadLanguages();
    this.loadCategories();
  }

  loadVocabulary() {
    this.vocabService.getVocabulary().subscribe((data) => {
      this.vocabList = data;
    });
  }

  loadCategories() {
    this.vocabService.getCategories().subscribe((category) => {
      this.categoriesList = category;
    });
  }

  loadLanguages() {
    this.vocabService.getLanguages().subscribe((language) => {
      this.languagesList = language;
    });
  }

  addWord() {
    this.vocabService.addWord(this.newWord).subscribe(() => {
      this.toastr.success('Word added!', '');
      this.newWord = { word: '', translation: '', example: '', category: '1', language_id: '1', };
      this.loadVocabulary();
    });
  }

  cancelEdit() {
    this.editingWordId = null;
    this.newWord = { word: '', translation: '', example: '', category: '1', language_id: '1' };
  }
}
