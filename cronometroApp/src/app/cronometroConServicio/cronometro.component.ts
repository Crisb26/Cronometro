import { Component, OnInit, OnDestroy } from '@angular/core';
import { CronometroService } from '../servicios/cronometro.service';
import { Subscription } from 'rxjs';

/**
 * Componente que usa el servicio CronometroService
 * Demuestra la Inyección de Dependencias de Angular
 */
@Component({
  selector: 'app-cronometro',
  templateUrl: './cronometro.component.html',
  styleUrls: ['./cronometro.component.css']
})
export class CronometroComponent implements OnInit, OnDestroy {
  // Propiedades para mostrar el tiempo
  public horas: number = 0;
  public minutos: number = 0;
  public segundos: number = 0;
  public milisegundos: number = 0;
  public estaEjecutando: boolean = false;

  // Suscripciones para limpiar al destruir el componente
  private subscriptions: Subscription = new Subscription();

  /**
   * Inyección de Dependencias: Angular inyecta automáticamente el servicio
   */
  constructor(private cronometroService: CronometroService) {
    console.log('CronometroComponent inicializado con servicio inyectado');
  }

  ngOnInit(): void {
    // Suscribirse al observable del tiempo
    this.subscriptions.add(
      this.cronometroService.tiempo$.subscribe(tiempo => {
        this.actualizarTiempo(tiempo);
      })
    );

    // Suscribirse al observable del estado
    this.subscriptions.add(
      this.cronometroService.ejecutando$.subscribe(ejecutando => {
        this.estaEjecutando = ejecutando;
      })
    );
  }

  ngOnDestroy(): void {
    // Limpiar todas las suscripciones
    this.subscriptions.unsubscribe();
    this.cronometroService.limpiar();
  }

  /**
   * Métodos que delegan la lógica al servicio
   */
  public iniciar(): void {
    this.cronometroService.iniciar();
  }

  public pausar(): void {
    this.cronometroService.pausar();
  }

  public reiniciar(): void {
    this.cronometroService.reiniciar();
  }

  /**
   * Actualiza las propiedades de tiempo para la vista
   */
  private actualizarTiempo(tiempo: number): void {
    this.milisegundos = Math.floor((tiempo % 1000) / 10);
    this.segundos = Math.floor((tiempo / 1000) % 60);
    this.minutos = Math.floor((tiempo / (1000 * 60)) % 60);
    this.horas = Math.floor(tiempo / (1000 * 60 * 60));
  }

  /**
   * Formatea números con dos dígitos
   */
  public formatear(valor: number): string {
    return valor < 10 ? '0' + valor : valor.toString();
  }
}
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CronometroService } from '../servicios/cronometro.service';
import { Subscription } from 'rxjs';

/**
 * Componente que usa el servicio CronometroService
 * Demuestra la Inyección de Dependencias de Angular
 */
@Component({
  selector: 'app-cronometro',
  templateUrl: './cronometro.component.html',
  styleUrls: ['./cronometro.component.css']
})
export class CronometroComponent implements OnInit, OnDestroy {
  // Propiedades para mostrar el tiempo
  public horas: number = 0;
  public minutos: number = 0;
  public segundos: number = 0;
  public milisegundos: number = 0;
  public estaEjecutando: boolean = false;

  // Suscripciones para limpiar al destruir el componente
  private subscriptions: Subscription = new Subscription();

  /**
   * Inyección de Dependencias: Angular inyecta automáticamente el servicio
   */
  constructor(private cronometroService: CronometroService) {
    console.log('CronometroComponent inicializado con servicio inyectado');
  }

  ngOnInit(): void {
    // Suscribirse al observable del tiempo
    this.subscriptions.add(
      this.cronometroService.tiempo$.subscribe(tiempo => {
        this.actualizarTiempo(tiempo);
      })
    );

    // Suscribirse al observable del estado
    this.subscriptions.add(
      this.cronometroService.ejecutando$.subscribe(ejecutando => {
        this.estaEjecutando = ejecutando;
      })
    );
  }

  ngOnDestroy(): void {
    // Limpiar todas las suscripciones
    this.subscriptions.unsubscribe();
    this.cronometroService.limpiar();
  }

  /**
   * Métodos que delegan la lógica al servicio
   */
  public iniciar(): void {
    this.cronometroService.iniciar();
  }

  public pausar(): void {
    this.cronometroService.pausar();
  }

  public reiniciar(): void {
    this.cronometroService.reiniciar();
  }

  /**
   * Actualiza las propiedades de tiempo para la vista
   */
  private actualizarTiempo(tiempo: number): void {
    this.milisegundos = Math.floor((tiempo % 1000) / 10);
    this.segundos = Math.floor((tiempo / 1000) % 60);
    this.minutos = Math.floor((tiempo / (1000 * 60)) % 60);
    this.horas = Math.floor(tiempo / (1000 * 60 * 60));
  }

  /**
   * Formatea números con dos dígitos
   */
  public formatear(valor: number): string {
    return valor < 10 ? '0' + valor : valor.toString();
  }
}
