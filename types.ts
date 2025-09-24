
export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export enum Filter {
  ALL = 'all',
  ACTIVE = 'active',
  COMPLETED = 'completed',
}
