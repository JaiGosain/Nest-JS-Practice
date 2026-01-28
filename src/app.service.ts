import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
}
@Injectable()
export class TruckService {
  truckNow(): string {
    return 'This will show the truck';
  }
}
