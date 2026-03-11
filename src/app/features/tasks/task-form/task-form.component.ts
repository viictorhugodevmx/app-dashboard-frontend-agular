import { Component, inject, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, NonNullableFormBuilder, Validators } from '@angular/forms';
import { TaskService, Task } from '../task.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TaskFormComponent {

  private fb = inject(NonNullableFormBuilder);
  private taskService = inject(TaskService);

  @Input() task?: Task | null;
  @Output() saved = new EventEmitter<void>();

  error = '';

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    status: ['todo'],
    priority: ['medium'],
    dueDate: ['']
  });

  ngOnChanges() {
    if (this.task) {
      this.form.patchValue({
        title: this.task.title,
        status: this.task.status,
        priority: this.task.priority,
        dueDate: this.task.dueDate ?? ''
      });
    }
  }

  submit() {
    if (this.form.invalid) return;

    const value = this.form.getRawValue() as Partial<Task>;

    const request = this.task
      ? this.taskService.updateTask(this.task._id, value)
      : this.taskService.createTask(value);

    request.subscribe({
      next: () => {
        this.form.reset({
          title: '',
          status: 'todo',
          priority: 'medium',
          dueDate: ''
        });
        this.saved.emit();
      },
      error: () => {
        this.error = 'Error guardando tarea';
      }
    });
  }
}
