import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { AppService } from './app.service';

interface Carta {
  id: number;
  nombre: string;
  tipo: string; // Monstruo, Mágica, Trampa
  atributo: string; // Luz, Oscuridad, Fuego, etc.
  nivel: number;
  poderAtaque: number;
  poderDefensa: number;
  ciudadOrigen: string;
  URLimagen: string;
}

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  private Cartas: Carta[] = [
    {
      id: 1,
      nombre: 'Dragón Blanco de Ojos Azules',
      tipo: 'Monstruo',
      atributo: 'Luz',
      nivel: 8,
      poderAtaque: 3000,
      poderDefensa: 2500,
      ciudadOrigen: 'Domino City',
      URLimagen: 'https://img.yugioh-card.com/ygo_cms/ygo/all/uploads/BlueEyesWhiteDragon-EN-LOB-C-1E.jpg',
    },
    {
      id: 2,
      nombre: 'Mago Oscuro',
      tipo: 'Monstruo',
      atributo: 'Oscuridad',
      nivel: 7,
      poderAtaque: 2500,
      poderDefensa: 2100,
      ciudadOrigen: 'Ciudad Batallas',
      URLimagen: 'https://img.yugioh-card.com/ygo_cms/ygo/all/uploads/DarkMagician-EN-SDY-C-1E.jpg',
    },
    {
      id: 3,
      nombre: 'Kuriboh',
      tipo: 'Monstruo',
      atributo: 'Oscuridad',
      nivel: 1,
      poderAtaque: 300,
      poderDefensa: 200,
      ciudadOrigen: 'Reino de los Duelos',
      URLimagen: 'https://img.yugioh-card.com/ygo_cms/ygo/all/uploads/Kuriboh-EN-MRD-C-1E.jpg',
    },
    {
      id: 4,
      nombre: 'Cilindro Mágico',
      tipo: 'Trampa',
      atributo: 'N/A',
      nivel: 0,
      poderAtaque: 0,
      poderDefensa: 0,
      ciudadOrigen: 'Domino City',
      URLimagen: 'https://img.yugioh-card.com/ygo_cms/ygo/all/uploads/MagicCylinder-EN-YSKR-C-1E.jpg',
    },
    {
      id: 5,
      nombre: 'Monstruo Renacido',
      tipo: 'Mágica',
      atributo: 'N/A',
      nivel: 0,
      poderAtaque: 0,
      poderDefensa: 0,
      ciudadOrigen: 'Reino de las Sombras',
      URLimagen: 'https://img.yugioh-card.com/ygo_cms/ygo/all/uploads/MonsterReborn-EN-LOB-C-1E.jpg',
    },
    {
      id: 6,
      nombre: 'Dragón Rojo Archidemonio',
      tipo: 'Monstruo',
      atributo: 'Fuego',
      nivel: 8,
      poderAtaque: 3000,
      poderDefensa: 2000,
      ciudadOrigen: 'Ciudad Nueva Domino',
      URLimagen: 'https://img.yugioh-card.com/ygo_cms/ygo/all/uploads/RedDragonArchfiend-EN-TDGS-C-1E.jpg',
    },
  ];
 
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('allCartas')
  getSelecciones() {
    return this.Cartas;
  }

  @Get('Carta/:id')
  getSeleccion(@Param('id') id: string) {
    const carta = this.Cartas.find(e => e.id === parseInt(id));
    return carta || { mensaje: 'Carta no encontrada' };
  }

}
