import { Controller, Get, Render } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  @Render('base')
  home() {
    return { title: 'Página Inicial', body: '<p>Bem-vindo ao sistema!</p>' };
  }
}
