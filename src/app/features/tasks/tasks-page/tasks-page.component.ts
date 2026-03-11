import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { TaskService, Task } from '../task.service';
import { CommonModule } from '@angular/common';
import { BehaviorSubject, switchMap } from 'rxjs';
import { TaskFormComponent } from '../task-form/task-form.component';
import { signal } from '@angular/core';

@Component({
  selector: 'app-tasks-page',
  standalone: true,
  imports: [CommonModule, TaskFormComponent],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TasksPageComponent {
  loading = signal(false);

  selectedTask: Task | null = null;

  private taskService = inject(TaskService);

  private refresh$ = new BehaviorSubject<void>(undefined);

  tasks$ = this.refresh$.pipe(
    switchMap(() => this.taskService.getTasks())
  );

  refresh() {
    this.loading.set(true);

    this.refresh$.next();

    setTimeout(() => {
      this.loading.set(false);
    }, 300);
  }

  deleteTask(id: string) {
    this.taskService.deleteTask(id).subscribe(() => this.refresh());
  }

  editTask(task: Task) {
    this.selectedTask = task;
  }

  trackById(index: number, task: Task) {
    return task._id;
  }
}
