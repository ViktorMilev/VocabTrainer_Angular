import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AddWordComponent } from './add-word/add-word.component';
import { VocabListComponent } from './vocab-list/vocab-list.component';
import { QuizComponent } from './quiz/quiz.component';
import { EditWordComponent } from './edit-word/edit-word.component';
import { SystemSettingsComponent } from './system-settings/system-settings.component';
import { AddLanguageComponent } from './add-language/add-language.component';
import { EditLanguageComponent } from './edit-language/edit-language.component';
import { AddVocabCategoryComponent } from './add-vocab-category/add-vocab-category.component';
import { EditVocabCategoryComponent } from './edit-vocab-category/edit-vocab-category.component';
import { AddQuizQuestionComponent } from './add-quiz-question/add-quiz-question.component';
import { EditQuizQuestionComponent } from './edit-quiz-question/edit-quiz-question.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add-word', component: AddWordComponent },
  { path: 'edit-word/:id', component: EditWordComponent },
  { path: 'vocab', component: VocabListComponent },
  { path: 'quiz', component: QuizComponent },
  { path: 'system/settings', component: SystemSettingsComponent },
  { path: 'add-category', component: AddVocabCategoryComponent },
  { path: 'edit-category/:id', component: EditVocabCategoryComponent },
  { path: 'add-language', component: AddLanguageComponent },
  { path: 'edit-language/:id', component: EditLanguageComponent },
  { path: 'add-quiz-question', component: AddQuizQuestionComponent },
  { path: 'edit-quiz-question/:id', component: EditQuizQuestionComponent },
];