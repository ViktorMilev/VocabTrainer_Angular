import { Component, OnInit } from '@angular/core';
import { VocabService, Language, QuizQuestion } from '../../../vocab.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrRootModule } from '../toastr-root.module';

@Component({
  selector: 'app-add-quiz-question',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './add-quiz-question.component.html',
  styleUrls: ['./add-quiz-question.component.css']
})


export class AddQuizQuestionComponent implements OnInit {

  languagesList: Language[] = [];

  model: QuizQuestion = {
    id: 0,
    language_id: 1,
    language_name: '',
    word: '',
    translation: '',
    example: '',
    category: '',
    proficiency: 0
  };

  constructor(private vocabService: VocabService, private router: Router) {}

  ngOnInit(): void {
    this.vocabService.getLanguages().subscribe(l => this.languagesList = l);
  }

  save() {
    const formData = new FormData();
    formData.append('word', this.model.word);
    formData.append('translation', this.model.translation);
    formData.append('example', this.model.example || '');
    formData.append('category', this.model.category || '');
    formData.append('proficiency', this.model.proficiency.toString());
    formData.append('language_id', this.model.language_id.toString());

    this.vocabService.addQuizQuestion(formData).subscribe(() => {
      this.router.navigate(['/system/settings']);
    });
  }

  cancelEdit() {
    this.router.navigate(['/system/settings']);
  }
}