export interface Position {
  id: string;
  name: string;
  created_at: string;
  _count: {
    users: number;
  };
}

export interface CreatePositionData {
  name: string;
}

export type UpdatePositionData = CreatePositionData;
