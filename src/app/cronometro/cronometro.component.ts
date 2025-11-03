import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subscription, BehaviorSubject, Observable } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';

@Component({
  selector: 'app-cronometro',
  templateUrl: './cronometro.component.html',
  styleUrls: ['./cronometro.component.css']
})
export class CronometroComponent implements OnInit, OnDestroy {
  // Observable para manejar el tiempo transcurrido
  private tiempoSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  public tiempo$: Observable<number> = this.tiempoSubject.asObservable();

  // Propiedades del cronómetro
  private subscription: Subscription | null = null;
  public estaEjecutando: boolean = false;
  public tiempoTranscurrido: number = 0;

  // Propiedades computadas para mostrar tiempo
  public horas: number = 0;
  public minutos: number = 0;
  public segundos: number = 0;
  public milisegundos: number = 0;

  constructor() {}

  ngOnInit(): void {
    // Suscribirse al observable para actualizar la vista
    this.tiempo$.subscribe(tiempo => {
      this.actualizarTiempo(tiempo);
    });
  }

  ngOnDestroy(): void {
    this.detener();
  }

  // Método para iniciar el cronómetro
  public iniciar(): void {
    if (!this.estaEjecutando) {
      this.estaEjecutando = true;
      const tiempoInicio = Date.now() - this.tiempoTranscurrido;

      // Crear observable con interval que emite cada 10ms
      this.subscription = interval(10)
        .pipe(
          import { Component, OnInit, OnDestroy } from '@angular/core';
          import { interval, Subscription, BehaviorSubject, Observable } from 'rxjs';
          import { map, takeWhile } from 'rxjs/operators';

          @Component({
            selector: 'app-cronometro',
            templateUrl: './cronometro.component.html',
            styleUrls: ['./cronometro.component.css']
          })
          export class CronometroComponent implements OnInit, OnDestroy {
            // Observable para manejar el tiempo transcurrido
            private tiempoSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);
            public tiempo$: Observable<number> = this.tiempoSubject.asObservable();

            // Propiedades del cronómetro
            private subscription: Subscription | null = null;
            public estaEjecutando: boolean = false;
            public tiempoTranscurrido: number = 0;

            // Propiedades computadas para mostrar tiempo
            public horas: number = 0;
            public minutos: number = 0;
            public segundos: number = 0;
            public milisegundos: number = 0;

            constructor() {}

            ngOnInit(): void {
              // Suscribirse al observable para actualizar la vista
              this.tiempo$.subscribe(tiempo => {
                this.actualizarTiempo(tiempo);
              });
            }

            ngOnDestroy(): void {
              this.detener();
            }

            // Método para iniciar el cronómetro
            public iniciar(): void {
              if (!this.estaEjecutando) {
                this.estaEjecutando = true;
                const tiempoInicio = Date.now() - this.tiempoTranscurrido;

                // Crear observable con interval que emite cada 10ms
                this.subscription = interval(10)
                  .pipe(
                    map(() => Date.now() - tiempoInicio),
                    takeWhile(() => this.estaEjecutando)
                  )
                  .subscribe(tiempo => {
                    this.tiempoTranscurrido = tiempo;
                    this.tiempoSubject.next(tiempo);
                  });
              }
            }

            // Método para pausar el cronómetro
            public pausar(): void {
              this.estaEjecutando = false;
              if (this.subscription) {
                this.subscription.unsubscribe();
                this.subscription = null;
              }
            }

            // Método para reiniciar el cronómetro
            public reiniciar(): void {
              this.pausar();
              this.tiempoTranscurrido = 0;
              this.tiempoSubject.next(0);
              this.horas = 0;
              this.minutos = 0;
              this.segundos = 0;
              this.milisegundos = 0;
            }

            // Método para detener completamente
            private detener(): void {
              this.pausar();
              if (this.subscription) {
                this.subscription.unsubscribe();
              }
            }

            // Método para actualizar el tiempo en formato legible
            private actualizarTiempo(tiempo: number): void {
              this.milisegundos = Math.floor((tiempo % 1000) / 10);
              this.segundos = Math.floor((tiempo / 1000) % 60);
              this.minutos = Math.floor((tiempo / (1000 * 60)) % 60);
              this.horas = Math.floor(tiempo / (1000 * 60 * 60));
            }

            // Método auxiliar para formatear números con dos dígitos
            public formatear(valor: number): string {
              return valor < 10 ? '0' + valor : valor.toString();
            }
          }
