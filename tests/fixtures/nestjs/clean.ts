import { ScaleService } from './scale-service.js';

const Injectable = (): ClassDecorator => () => undefined;

@Injectable()
export class AppModule {}

@Injectable()
export class ScaleController {
  constructor(private readonly scaleService: ScaleService) {}

  unit(): string {
    return this.scaleService.unit;
  }
}
