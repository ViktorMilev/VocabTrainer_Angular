import { Component, OnInit } from '@angular/core';
import { VocabService, Language, QuizQuestion } from '../../../vocab.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrRootModule } from '../toastr-root.module';

@Component({
  selector: 'app-edit-quiz-question',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './edit-quiz-question.component.html',
  styleUrls: ['./edit-quiz-question.component.css']
})


export class EditQuizQuestionComponent implements OnInit {

  languagesList: Language[] = [];
  model!: QuizQuestion;
  questionId!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private vocabService: VocabService
  ) {}

  ngOnInit(): void {
    this.questionId = Number(this.route.snapshot.paramMap.get('id'));

    this.vocabService.getLanguages().subscribe(l => this.languagesList = l);

    this.vocabService.getQuizQuestion(this.questionId).subscribe(q => {
      this.model = { ...q };
    });
  }

  save() {
    const formData = new FormData();
    formData.append('id', this.questionId.toString());
    formData.append('word', this.model.word);
    formData.append('translation', this.model.translation);
    formData.append('example', this.model.example || '');
    formData.append('category', this.model.category || '');
    formData.append('proficiency', this.model.proficiency.toString());
    formData.append('language_id', this.model.language_id.toString());

    this.vocabService.updateQuizQuestion(formData).subscribe(() => {
      this.router.navigate(['/system/settings']);
    });
  }

  cancelEdit() {
    this.router.navigate(['/system/settings']);
  }
}
