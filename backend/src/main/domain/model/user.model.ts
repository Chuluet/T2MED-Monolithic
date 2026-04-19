export interface UserModel {
  uid: string;
  name: string;
  lastName: string;
  email: string;
  phone: string;
  emergencyPhone?: string | null;
  createdAt?: FirebaseFirestore.Timestamp;
}