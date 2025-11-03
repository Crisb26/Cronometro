import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, interval, Subscription } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';

/**
 * Servicio que implementa el patrón Observable para gestionar el cronómetro
 * Utiliza BehaviorSubject para mantener el estado actual del tiempo
 * Demuestra el patrón de Inyección de Dependencias de Angular
 */
@Injectable({
  providedIn: 'root'
})
export class CronometroService {
  // BehaviorSubject para mantener y emitir el estado actual del tiempo
  private tiempoSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  // Observable público para que los componentes se suscriban
  public tiempo$: Observable<number> = this.tiempoSubject.asObservable();

  // Subject para el estado de ejecución
  private ejecutandoSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  public ejecutando$: Observable<boolean> = this.ejecutandoSubject.asObservable();

  private subscription: Subscription | null = null;
  private tiempoTranscurrido: number = 0;

  constructor() {
    console.log('CronometroService inicializado - Patrón Singleton');
  }

  /**
   * Inicia el cronómetro utilizando el operador interval de RxJS
   */
  public iniciar(): void {
    if (!this.ejecutandoSubject.value) {
      this.ejecutandoSubject.next(true);
      const tiempoInicio = Date.now() - this.tiempoTranscurrido;

      // Crear observable que emite cada 10ms
      this.subscription = interval(10)
        .pipe(
          map(() => Date.now() - tiempoInicio),
          takeWhile(() => this.ejecutandoSubject.value)
        )
        .subscribe(tiempo => {
          this.tiempoTranscurrido = tiempo;
          this.tiempoSubject.next(tiempo);
        });
    }
  }

  /**
   * Pausa el cronómetro
   */
  public pausar(): void {
    this.ejecutandoSubject.next(false);
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
  }

  /**
   * Reinicia el cronómetro a cero
   */
  public reiniciar(): void {
    this.pausar();
    this.tiempoTranscurrido = 0;
    this.tiempoSubject.next(0);
  }

  /**
   * Obtiene el tiempo actual transcurrido
   */
  public obtenerTiempoActual(): number {
    return this.tiempoTranscurrido;
  }

  /**
   * Limpia las suscripciones al destruir el servicio
   */
  public limpiar(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
