import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('Registro')
  registro(@Body() body: { nombre: string; email: string; password: string }) {
    return this.authService.registro(body);
  }

  @Post('Incio')
  login(@Body() body: { email: string; password: string }) {
    return this.authService.login(body.email, body.password);
  }
}