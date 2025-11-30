import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from './../toastr-root.module';

import { Category, Language, QuizQuestion, VocabService, Vocabulary } from '../../../vocab.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-system-settings',
  imports: [CommonModule, FormsModule, RouterModule, ToastrRootModule],
  templateUrl: './system-settings.component.html',
  styleUrls: ['./system-settings.component.css']
})


export class SystemSettingsComponent {
  activeTab: string = 'categories';

  categoriesList: Category[] = [];
  pagedCategoriesList: Category[] = [];
  currentCatPage: number = 1;
  itemsPerCatPage: number = 10;

  languagesList: Language[] = [];
  pagedLanguagesList: Language[] = [];
  currentLangPage: number = 1;
  itemsPerLangPage: number = 10;

  questionsList: QuizQuestion[] = [];
  pagedQuestionsList: QuizQuestion[] = [];
  currentQuestionPage: number = 1;
  itemsPerQuestionPage: number = 10;

  questionsLangFilter: number | null = null;

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadLanguages();
    this.loadQuestions();
  }

  loadCategories() {
    this.vocabService.getCategories().subscribe((category) => {
      this.categoriesList = category;
      this.changeCategoryPage(1);
    });
  }

  loadLanguages() {
    this.vocabService.getLanguages().subscribe((language) => {
      this.languagesList = language;
      this.changeLangPage(1);
    });
  }

  get totalLangPagesArray() {
    const total = Math.ceil(this.languagesList.length / this.itemsPerLangPage);
    return Array(total).fill(0);
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  changeCategoryPage(page: number) {
    this.currentCatPage = page;
    const start = (page - 1) * this.itemsPerCatPage;
    const end = start + this.itemsPerCatPage;
    this.pagedCategoriesList = this.categoriesList.slice(start, end);
  }

  changeLangPage(page: number) {
    this.currentLangPage = page;
    const start = (page - 1) * this.itemsPerLangPage;
    const end = start + this.itemsPerLangPage;
    this.pagedLanguagesList = this.languagesList.slice(start, end);
  }

  deleteCategory(id: number) {
    this.vocabService.deleteCategory(id).subscribe(() => {
      this.toastr.success('Category deleted!', '');
      this.loadCategories();
    });
  }

  deleteLanguage(id: number) {
    this.vocabService.deleteLanguage(id).subscribe(() => {
      this.toastr.success('Language deleted!', '');
      this.loadLanguages();
    });
  }

  loadQuestions() {
    this.vocabService.getQuizQuestions().subscribe((questions) => {
      this.questionsList = questions.map(q => ({
        ...q,
        language_name: this.getLanguageName(q.language_id)
      }));
      this.applyQuestionFilter();
    });
  }

  getLanguageName(id: number): string {
    const lang = this.languagesList.find(l => l.id === id);
    return lang ? lang.name : '';
  }

  applyQuestionFilter() {
    const filtered = this.questionsLangFilter
      ? this.questionsList.filter(q => q.language_id === this.questionsLangFilter)
      : this.questionsList;

    this.currentQuestionPage = 1;
    this.paginateQuestions(filtered);
  }

  paginateQuestions(list: (QuizQuestion & { language_name: string })[]) {
    const start = (this.currentQuestionPage - 1) * this.itemsPerQuestionPage;
    const end = start + this.itemsPerQuestionPage;
    this.pagedQuestionsList = list.slice(start, end);
  }

  changeQuestionsPage(page: number) {
    this.currentQuestionPage = page;
    const filtered = this.questionsLangFilter
      ? this.questionsList.filter(q => q.language_id === this.questionsLangFilter)
      : this.questionsList;
    this.paginateQuestions(filtered);
  }

  get totalCatPagesArray() {
    const total = Math.ceil(this.categoriesList.length / this.itemsPerCatPage);
    return Array(total).fill(0);
  }

  get totalQuestionPagesArray() {
    const filtered = this.questionsLangFilter
      ? this.questionsList.filter(q => q.language_id === this.questionsLangFilter)
      : this.questionsList;

    const total = Math.ceil(filtered.length / this.itemsPerQuestionPage);
    return Array(total).fill(0);
  }

  deleteQuestion(id: number) {
    this.vocabService.deleteQuizQuestion(id).subscribe(() => {
      this.toastr.success('Question deleted!', '');
      this.loadQuestions();
    });
  }
}
