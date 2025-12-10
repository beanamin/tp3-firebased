import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormationsDetailsComponent } from './formations-details.component';

describe('FormationsDetailsComponent', () => {
  let component: FormationsDetailsComponent;
  let fixture: ComponentFixture<FormationsDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormationsDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormationsDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
