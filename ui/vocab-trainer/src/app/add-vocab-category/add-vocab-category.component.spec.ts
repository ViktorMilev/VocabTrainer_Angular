import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddVocabCategoryComponent } from './add-vocab-category.component';

describe('AddVocabCategoryComponent', () => {
  let component: AddVocabCategoryComponent;
  let fixture: ComponentFixture<AddVocabCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddVocabCategoryComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddVocabCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
