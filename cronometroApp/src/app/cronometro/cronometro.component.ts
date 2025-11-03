import { Component, OnInit, OnDestroy } from '@angular/core';
import { interval, Subscription, BehaviorSubject, Observable } from 'rxjs';
import { map, takeWhile } from 'rxjs/operators';

@Component({
  selector: 'app-cronometro',
  standalone: true,
  templateUrl: './cronometro.component.html',
  styleUrls: ['./cronometro.component.css']
})
export class CronometroComponent implements OnInit, OnDestroy {
  private tiempoSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  public tiempo$: Observable<number> = this.tiempoSubject.asObservable();

  private subscription: Subscription | null = null;
  public estaEjecutando: boolean = false;
  public tiempoTranscurrido: number = 0;

  public horas: number = 0;
  public minutos: number = 0;
  public segundos: number = 0;
  public milisegundos: number = 0;

  constructor() {}

  ngOnInit(): void {
    this.tiempo$.subscribe((tiempo: number) => {
      this.actualizarTiempo(tiempo);
    });
  }

  ngOnDestroy(): void {
    this.detener();
  }

  public iniciar(): void {
    if (!this.estaEjecutando) {
      this.estaEjecutando = true;
      const tiempoInicio = Date.now() - this.tiempoTranscurrido;

      this.subscription = interval(10)
        .pipe(
          map(() => Date.now() - tiempoInicio),
          takeWhile(() => this.estaEjecutando)
        )
        .subscribe((tiempo: number) => {
          this.tiempoTranscurrido = tiempo;
          this.tiempoSubject.next(tiempo);
        });
    }
  }

  public pausar(): void {
    this.estaEjecutando = false;
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
  }

  public reiniciar(): void {
    this.pausar();
    this.tiempoTranscurrido = 0;
    this.tiempoSubject.next(0);
    this.horas = 0;
    this.minutos = 0;
    this.segundos = 0;
    this.milisegundos = 0;
  }

  private detener(): void {
    this.pausar();
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  private actualizarTiempo(tiempo: number): void {
    this.milisegundos = Math.floor((tiempo % 1000) / 10);
    this.segundos = Math.floor((tiempo / 1000) % 60);
    this.minutos = Math.floor((tiempo / (1000 * 60)) % 60);
    this.horas = Math.floor(tiempo / (1000 * 60 * 60));
  }

  public formatear(valor: number): string {
    return valor < 10 ? '0' + valor : valor.toString();
  }
}
