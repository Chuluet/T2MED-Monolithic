import { Module } from '@nestjs/common';
import { FirebaseModule } from './main/infrastructure/config/firebase.module';
import { UserModule } from './main/user.module';
@Module({
  imports: [
    FirebaseModule,
    UserModule,
  ],
})
export class AppModule {}