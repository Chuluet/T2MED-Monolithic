import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import { UserRepository } from '../../infrastructure/persistence/user.repository';
import { RegisterDto } from '../../presentation/dto/register.dto';
import { UserRules } from '../../domain/rules/user.rules';
import { UserModel } from '../../domain/model/user.model';

@Injectable()
export class UserService {
  constructor(private userRepo: UserRepository) {}

  // ─── REGISTRO ─────────────────────────────────────────────
  async createUser(data: RegisterDto) {
    // Valida todas las reglas de negocio antes de tocar Firebase
    UserRules.validarRegistro(data);

    const userRecord = await admin.auth().createUser({
      email: data.email,
      password: data.password,
      displayName: `${data.name} ${data.lastName}`,
    });

    // Construye el modelo antes de guardarlo
    // — deja claro qué campos se persisten y con qué tipos
    const nuevoUsuario: Omit<UserModel, 'uid'> = {
      name: data.name,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      emergencyPhone: data.emergencyPhone || null,
      createdAt: admin.firestore.Timestamp.now(),
    };

    await this.userRepo.createUserDoc(userRecord.uid, nuevoUsuario);

    return {
      message: 'Usuario creado correctamente',
      uid: userRecord.uid,
    };
  }
}