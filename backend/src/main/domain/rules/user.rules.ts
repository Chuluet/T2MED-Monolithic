import { BadRequestException } from '@nestjs/common';

export class UserRules {

  static validarEmail(email: string) {
    if (!email?.trim())
      throw new BadRequestException('El correo es obligatorio');
    const pattern = /^[\w.+\-]+@[a-zA-Z\d\-]+\.[a-zA-Z]{2,}$/;
    if (!pattern.test(email.trim()))
      throw new BadRequestException('El formato del correo no es válido');
  }

  static validarPassword(password: string) {
    if (!password)
      throw new BadRequestException('La contraseña es obligatoria');
    if (password.length < 8)
      throw new BadRequestException('Mínimo 8 caracteres');
    if (!/[A-Z]/.test(password))
      throw new BadRequestException('Debe incluir al menos una mayúscula');
    if (!/[0-9]/.test(password))
      throw new BadRequestException('Debe incluir al menos un número');
  }

  static validarTelefono(phone: string, label = 'Teléfono') {
    if (!phone?.trim())
      throw new BadRequestException(`${label} es obligatorio`);
    const pattern = /^\+[1-9]\d{0,2}\d{7,12}$/;
    if (!pattern.test(phone.trim()))
      throw new BadRequestException(`${label}: formato inválido (+573001234567)`);
  }

  static validarRegistro(data: {
    name: string;
    lastName: string;
    email: string;
    password: string;
    phone: string;
    emergencyPhone?: string | null;
  }) {
    if (!data.name?.trim())
      throw new BadRequestException('El nombre es obligatorio');
    if (!data.lastName?.trim())
      throw new BadRequestException('El apellido es obligatorio');

    UserRules.validarEmail(data.email);
    UserRules.validarPassword(data.password);
    UserRules.validarTelefono(data.phone, 'Teléfono principal');

    // Solo valida emergencyPhone si viene — es opcional
    if (data.emergencyPhone)
      UserRules.validarTelefono(data.emergencyPhone, 'Teléfono de emergencia');
  }
}