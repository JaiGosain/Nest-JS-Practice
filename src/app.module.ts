import { Module } from '@nestjs/common';
import { AppController, TruckController } from './app.controller';
import { AppService, TruckService } from './app.service';
import { CatsController } from './app.controller';
import { CatsService } from './cats.service';
@Module({
  imports: [],
  controllers: [AppController, CatsController, TruckController],
  providers: [AppService, CatsService, TruckService],
})
export class AppModule {}
