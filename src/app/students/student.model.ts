export interface Student {
  id?: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  class: string;
  profilePhoto?: File | null;
  photoUrl?: string; 
}

export const SUBJECTS = ['Mathematics', 'Science', 'English', 'History'];
export const CLASSES = ['Class A', 'Class B', 'Class C', 'Class D'];
