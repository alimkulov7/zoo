import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOW WOW!';
  }

  public introduce(): string {
    return '55555DCLD!';
  }

  public modifyDetail(): string {
    return 'Successsfully modified';
  }
}
