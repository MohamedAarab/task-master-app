import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskSearchComponent } from './task-search.component';
import { TaskFilterModel } from '../../models';

describe('TaskSearchComponent', () => {
  let component: TaskSearchComponent;
  let fixture: ComponentFixture<TaskSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('emits initial filters', () => {
    const spy = spyOn(component.filterChange, 'emit');
    component.ngOnInit();
    expect(spy).toHaveBeenCalled();
  });

  it('emits changes on update', () => {
    const spy = spyOn(component.filterChange, 'emit');
    component.form.patchValue({ query: 'a' });
    fixture.detectChanges();
    expect(spy).toHaveBeenCalledWith(jasmine.objectContaining({ query: 'a' }) as unknown as TaskFilterModel);
  });
});
