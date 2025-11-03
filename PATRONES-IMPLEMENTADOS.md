<!-- Archivo intencionalmente vacío por solicitud: documentación removida para dejar solo código. -->

## 1. Patrón Observer (Observable)

### ¿Qué es?
El patrón Observer define una relación uno-a-muchos entre objetos, donde cuando un objeto (Observable) cambia de estado, todos sus dependientes (Observadores) son notificados automáticamente.

### Implementación en el proyecto
```typescript
// Observable que emite el tiempo actual
public tiempo$: Observable<number>;

// Los componentes se suscriben para recibir actualizaciones
this.tiempo$.subscribe(tiempo => {
  this.actualizarTiempo(tiempo);
});
```

### Diagrama
```
    Observable (Tiempo)
           |
    Emite señales
           |
    ┌──────┴──────┐
    │             │
Observador 1  Observador 2
(Componente)  (Otro Componente)
```

---

## 2. BehaviorSubject

### ¿Qué es?
BehaviorSubject es un tipo especial de Observable que:
- Mantiene el último valor emitido
- Los nuevos suscriptores reciben inmediatamente el valor actual
- Ideal para mantener estado en aplicaciones

### Diferencias con Observable regular
| Observable | BehaviorSubject |
|-----------|-----------------|
| Cold (frío) | Hot (caliente) |
| No mantiene estado | Mantiene último valor |
| Suscriptores reciben valores futuros | Suscriptores reciben valor actual + futuros |

### Implementación
```typescript
private tiempoSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);
public tiempo$: Observable<number> = this.tiempoSubject.asObservable();

// Emitir nuevo valor
this.tiempoSubject.next(nuevoTiempo);
```

---

## 3. Inyección de Dependencias (Dependency Injection)

### ¿Qué es?
Patrón de diseño donde las dependencias de una clase se proporcionan desde el exterior, en lugar de crearlas internamente.

### Ventajas
- ✅ Código más testeable
- ✅ Bajo acoplamiento
- ✅ Reutilización de código
- ✅ Fácil de mantener

### Implementación en Angular
```typescript
// El servicio se marca como inyectable
@Injectable({
  providedIn: 'root'  // Singleton en toda la aplicación
})
export class CronometroService { }

// El componente recibe el servicio inyectado
constructor(private cronometroService: CronometroService) { }
```

### Motor de Inyección de Angular
Angular usa un **Injector jerárquico**:
```
Application Injector (root)
    |
Module Injector
    |
Component Injector
```

---

## 4. Singleton Pattern

### ¿Qué es?
Garantiza que una clase tenga una única instancia en toda la aplicación.

### Implementación
```typescript
@Injectable({
  providedIn: 'root'  // ← Esto hace que sea Singleton
})
```

Todos los componentes que inyecten este servicio compartirán la misma instancia.

---

## 5. Subscription Pattern (Patrón de Suscripción)

### ¿Qué es?
Gestión del ciclo de vida de las suscripciones para evitar memory leaks.

### Implementación
```typescript
private subscriptions: Subscription = new Subscription();

ngOnInit(): void {
  // Agregar suscripciones
  this.subscriptions.add(
    this.observable$.subscribe(...)
  );
}

ngOnDestroy(): void {
  // Limpiar todas las suscripciones
  this.subscriptions.unsubscribe();
}
```

---

## 📊 Flujo de Datos en el Proyecto

```
1. Usuario hace clic en "Iniciar"
           ↓
2. Componente llama a servicio.iniciar()
           ↓
3. Servicio crea Observable con interval(10)
           ↓
4. interval emite valores cada 10ms
           ↓
5. Operador map() transforma el valor
           ↓
6. BehaviorSubject emite el nuevo tiempo
           ↓
7. Componente (suscrito) recibe la actualización
           ↓
8. Componente actualiza la vista
           ↓
9. Usuario ve el tiempo actualizado
```

---

## 🔍 Operadores RxJS Utilizados

### interval
Crea un Observable que emite valores secuenciales en intervalos de tiempo.
```typescript
interval(10) // Emite 0, 1, 2, 3... cada 10ms
```

### map
Transforma cada valor emitido.
```typescript
map(() => Date.now() - tiempoInicio)
```

### takeWhile
Continúa la suscripción mientras la condición sea verdadera.
```typescript
takeWhile(() => this.estaEjecutando)
```

---

## 💡 Buenas Prácticas Implementadas

1. **Limpieza de suscripciones**: Siempre unsubscribe en ngOnDestroy
2. **Servicios Singleton**: Usar `providedIn: 'root'`
3. **Readonly properties**: Para valores que no deben cambiar
4. **Separación de responsabilidades**: Componente maneja vista, Servicio maneja lógica
5. **Tipado fuerte**: Usar tipos de TypeScript
6. **Nombres descriptivos**: Variables y métodos con nombres claros

---

## 📚 Comparación de Patrones

### Sin Inyección de Dependencias (❌ Mal)
```typescript
export class CronometroComponent {
  private servicio = new CronometroService(); // Acoplamiento
}
```

### Con Inyección de Dependencias (✅ Bien)
```typescript
export class CronometroComponent {
  constructor(private servicio: CronometroService) { }
}
```

---

## 🎯 Resumen

Este proyecto demuestra:
- ✅ Patrón Observer con RxJS
- ✅ BehaviorSubject para gestión de estado
- ✅ Inyección de Dependencias
- ✅ Singleton Pattern
- ✅ Subscription Management
- ✅ Operadores RxJS (interval, map, takeWhile)
- ✅ Separación de responsabilidades
- ✅ Código limpio y mantenible
