import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from '../toastr-root.module';

import { Language, VocabService, Vocabulary } from '../../../vocab.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-language',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './edit-language.component.html',
  styleUrl: './edit-language.component.css'
})


export class EditLanguageComponent {
  id!: number;
  vocabList: Vocabulary[] = [];
  languagesList: Language[] = [];
  updatedLanguage = {
    name: ''
  };
  editingWordId: number | null = 1;

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id')!);
    this.loadVocabulary(this.id);
    this.loadLanguages();
  }

  loadVocabulary(id: number) {
    this.vocabService.getLanguageById(id).subscribe((data) => {
      this.updatedLanguage = {
        name: data.name ?? '',  
      };
    });
  }

  loadLanguages() {
    this.vocabService.getLanguages().subscribe((language) => {
      this.languagesList = language;
    });
  }

  editLanguage() {
    this.vocabService.updateLanguage(this.id, this.updatedLanguage).subscribe(() => {
      this.toastr.success('Language updated!', '');
      this.updatedLanguage = { name: '' };
      this.loadVocabulary(this.id);
    });
  }

  cancelEdit() {
    this.editingWordId = null;
    this.updatedLanguage = { name: '' };
    this.router.navigate(['system/settings']);
  }
}