import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from './../toastr-root.module';

import { Category, Language, VocabService, Vocabulary } from '../../../vocab.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-word',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './edit-word.component.html',
  styleUrl: './edit-word.component.css'
})


export class EditWordComponent {
  id!: number;
  vocabList: Vocabulary[] = [];
  categoriesList: Category[] = [];
  languagesList: Language[] = [];
  updatedWord = {
    word: '',
    translation: '',
    example: '',
    category: '',
    language_id: '',
  };
  editingWordId: number | null = 1;

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id')!);
    this.loadVocabulary(this.id);
    this.loadLanguages();
    this.loadCategories();
  }

  loadVocabulary(id: number) {
    this.vocabService.getVocabularyById(id).subscribe((data) => {
      this.updatedWord = {
        word: data.word,
        translation: data.translation,
        example: data.example ?? '',
        category: data.category ?? '',
        language_id: data.language_id ?? '',
      };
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

  editWord() {
    this.vocabService.updateWord(this.id, this.updatedWord).subscribe(() => {
      this.toastr.success('Word updated!', '');
      this.updatedWord = { word: '', translation: '', example: '', category: '', language_id: '', };
      this.loadVocabulary(this.id);
    });
  }

  cancelEdit() {
    this.editingWordId = null;
    this.updatedWord = { word: '', translation: '', example: '', category: '', language_id: '' };
    this.router.navigate(['vocab']);
  }
}