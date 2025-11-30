import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from './../toastr-root.module';

import { VocabService, Vocabulary, Category } from '../../../vocab.service';

@Component({
  selector: 'app-vocab-list',
  imports: [RouterModule, CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './vocab-list.component.html',
  styleUrl: './vocab-list.component.css'
})


export class VocabListComponent {
  vocabCategoriesList: Category[] = [];
  vocabList: Vocabulary[] = [];
  vocabByCategoryList: Vocabulary[] = [];
  pagedVocabList: Vocabulary[] = [];
  pagedVocabByCategoryList: Vocabulary[] = [];
  currentPage = 1;
  pageSize = 10;
  totalFilteredPagesArray: number[] = [];
  totalPagesArray: number[] = [];
  newWord = {
    word: '',
    translation: '',
    example: '',
    category: '',
    language: '',
  };
  editingWordId: number | null = null;
  activeTab: string = 'all';

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService) { }

  ngOnInit(): void {
    this.loadCategories();
    this.loadVocabulary();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
    this.currentPage = 1;

    if (tab === 'all') {
      this.pagedVocabList = this.vocabList.slice(0, this.pageSize);
      const totalPages = Math.ceil(this.vocabList.length / this.pageSize);
      this.totalPagesArray = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      const categoryId = parseInt(tab.replace('vocab-category-', ''));
      this.loadVocabularyByCategory(categoryId);
      const filtered = this.vocabByCategoryList.filter(v => v.category_id === categoryId);
      this.pagedVocabByCategoryList = filtered.slice(0, this.pageSize);
      const totalPages = Math.ceil(filtered.length / this.pageSize);
      this.totalFilteredPagesArray = Array.from({ length: totalPages }, (_, i) => i + 1);
      console.log(this.pagedVocabByCategoryList);
    }
  }

  loadCategories() {
    this.vocabService.getCategories().subscribe((data) => {
      this.vocabCategoriesList = data;
      this.setActiveTab('all');
    });
  }

  loadVocabulary() {
    this.vocabService.getVocabulary().subscribe((data) => {
      this.vocabList = data;
      this.setActiveTab(this.activeTab);
    });
  }

  loadVocabularyByCategory(categoryId: number) {
    this.vocabService.getVocabularyByCategory(categoryId).subscribe((data) => {
      this.vocabByCategoryList = data;
      this.setActiveTab(this.activeTab);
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

  deleteWord(id: number) {
    this.vocabService.deleteWord(id).subscribe(() => {
      this.toastr.success('Word deleted!', '');
      this.loadVocabulary();
    });
  }

  updateFilteredPagination() {
    const totalPages = Math.ceil(this.vocabList.length / this.pageSize);
    this.totalFilteredPagesArray = Array.from({ length: totalPages }).fill(0).map((_, i) => i + 1);
    this.changeFilteredPage(this.currentPage);
  }

  updatePagination() {
    const totalPages = Math.ceil(this.vocabList.length / this.pageSize);
    this.totalPagesArray = Array.from({ length: totalPages }).fill(0).map((_, i) => i + 1);
    this.changePage(this.currentPage);
  }

  changeFilteredPage(page: number) {
    this.currentPage = page;
    const categoryId = parseInt(this.activeTab.replace('vocab-category-', ''));
    const filtered = this.vocabList.filter(v => v.category_id === categoryId);
    const start = (page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedVocabByCategoryList = filtered.slice(start, end);
  }

  changePage(page: number) {
    this.currentPage = page;
    const start = (page - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.pagedVocabList = this.vocabList.slice(start, end);
  }
}