import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVocabCategoryComponent } from './edit-vocab-category.component';

describe('EditVocabCategoryComponent', () => {
  let component: EditVocabCategoryComponent;
  let fixture: ComponentFixture<EditVocabCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditVocabCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditVocabCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
