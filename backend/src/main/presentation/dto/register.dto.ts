import { IsEmail, IsString, MinLength, IsOptional } from 'class-validator';

export class RegisterDto {
    @IsEmail({}, { message: 'Correo inválido' })
    email!: string;

    @IsString()
    @MinLength(8, { message: 'Mínimo 8 caracteres' })
    password!: string;

    @IsString()
    name!: string;

    @IsString()
    lastName!: string;

    @IsString()
    phone!: string;

    @IsOptional()
    @IsString()
    emergencyPhone?: string;
}