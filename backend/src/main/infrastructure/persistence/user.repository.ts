import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class UserRepository {
  private db = admin.firestore();

  async getUserById(uid: string) {
    const doc = await this.db.collection('users').doc(uid).get();
    return doc.exists ? doc.data() : null;
  }

  async updateUser(uid: string, data: any) {
    await this.db.collection('users').doc(uid).update(data);
  }

  async createUserDoc(uid: string, data: any) {
    await this.db.collection('users').doc(uid).set(data);
  }

  async saveAlert(userId: string, alertData: any) {
    await this.db
      .collection('users')
      .doc(userId)
      .collection('alertas_sms_pendientes')
      .add(alertData);
  }

  async updateFcmToken(userId: string, token: string) {
    await this.db.collection('users').doc(userId).update({
      fcmToken: token,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });
  }

  async getFcmToken(userId: string): Promise<string | null> {
    const doc = await this.db.collection('users').doc(userId).get();
    return doc.data()?.fcmToken || null;
  }
}