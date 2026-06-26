import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { WmsModule } from './modules/auth/wms/wms.module';

@Module({
  imports: [
    JwtModule.register({
      secret: 'mySuperSecretKeyForJwtGeneration123456789',
    }),

    AuthModule,
    WmsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
