import { Injectable, inject } from '@angular/core';
import { ApiService } from '../../core/api/api.service';
import { Observable } from 'rxjs';

export interface Task {
  _id: string;
  title: string;
  status: 'todo' | 'doing' | 'done';
  priority: 'low' | 'medium' | 'high';
  dueDate: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private api = inject(ApiService);

  getTasks(): Observable<{ items: Task[] }> {
    return this.api.get('tasks');
  }

  createTask(data: Partial<Task>) {
    return this.api.post('tasks', data);
  }

  updateTask(id: string, data: Partial<Task>) {
    return this.api.put(`tasks/${id}`, data);
  }

  deleteTask(id: string) {
    return this.api.delete(`tasks/${id}`);
  }
}
