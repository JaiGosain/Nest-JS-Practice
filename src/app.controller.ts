import { Controller, Get, Query, Redirect } from '@nestjs/common';
import { AppService, TruckService } from './app.service';
import { Param } from '@nestjs/common';

import { CatsService } from './cats.service';
@Controller('hello')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return 'this.appService.getHello()';
  }
  @Get('WELCOME')
  getbye(): string {
    return 'Welcome to NestJS';
  }
  @Get(':name')
  greetUser(@Param('name') name: string) {
    return `Hello ${name}`;
  }
}

@Controller('cats')
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  @Get('get')
  findAll() {
    return this.catsService.findAll();
  }

  //   @Post('post')
  //   create(@Body() body: any) {
  //   return 'this will return post values';
  // }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.catsService.findone(id);
  }
  @Get('docs')
  @Redirect('https://docs.nestjs.com', 302)
  getDocs(@Query('version') version) {
    if (version && version === '5') {
      return { url: 'https://docs.nestjs.com/v5/' };
    }
  }
}
@Controller('Truck')
export class TruckController {
  constructor(private readonly truckService: TruckService) {}
  @Get('Number')
  trucknow(): string {
    return this.truckService.truckNow();
  }
}
