import { Component, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { ToastrRootModule } from '../toastr-root.module';

import { Category, VocabService, Vocabulary } from '../../../vocab.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edit-vocab-category',
  imports: [CommonModule, HttpClientModule, FormsModule, ReactiveFormsModule, ToastrRootModule],
  templateUrl: './edit-vocab-category.component.html',
  styleUrl: './edit-vocab-category.component.css'
})


export class EditVocabCategoryComponent {
  id!: number;
  vocabList: Vocabulary[] = [];
  categoriesList: Category[] = [];
  updatedCategory = {
    name: ''
  };
  editingWordId: number | null = 1;

  private toastr = inject(ToastrService);

  constructor(private vocabService: VocabService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id')!);
    this.loadVocabulary(this.id);
    this.loadCategorys();
  }

  loadVocabulary(id: number) {
    this.vocabService.getCategoryById(id).subscribe((data) => {
      this.updatedCategory = {
        name: data.name ?? '',  
      };
    });
  }

  loadCategorys() {
    this.vocabService.getCategories().subscribe((category) => {
      this.categoriesList = category;
    });
  }

  editCategory() {
    this.vocabService.updateCategory(this.id, this.updatedCategory).subscribe(() => {
      this.toastr.success('Category updated!', '');
      this.updatedCategory = { name: '' };
      this.loadVocabulary(this.id);
    });
  }

  cancelEdit() {
    this.editingWordId = null;
    this.updatedCategory = { name: '' };
    this.router.navigate(['system/settings']);
  }
}