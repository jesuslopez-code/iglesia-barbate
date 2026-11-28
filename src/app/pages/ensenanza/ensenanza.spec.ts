import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { PREDICAS } from '../../data/predicas.data';
import { Ensenanza, fechaCorta } from './ensenanza';

async function crear(query = ''): Promise<ComponentFixture<Ensenanza>> {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({
    imports: [Ensenanza],
    providers: [provideRouter([{ path: 'ensenanza', component: Ensenanza }])],
  });
  if (query) {
    await TestBed.inject(Router).navigateByUrl('/ensenanza?' + query);
  }
  const fixture = TestBed.createComponent(Ensenanza);
  await fixture.whenStable();
  return fixture;
}

function titulo(f: ComponentFixture<Ensenanza>): string {
  return f.nativeElement.querySelector('.destacada__titulo').textContent.trim();
}

function filas(f: ComponentFixture<Ensenanza>): HTMLButtonElement[] {
  return Array.from(f.nativeElement.querySelectorAll('.fila'));
}

describe('Ensenanza', () => {
  beforeEach(() => {
    // jsdom no implementa scrollIntoView.
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('destaca la última prédica y la lista no la incluye', async () => {
    const f = await crear();
    expect(titulo(f)).toBe(PREDICAS[0].titulo);
    const h1 = f.nativeElement.querySelectorAll('h1');
    expect(h1.length).toBe(1);
    expect(h1[0].textContent).toContain('Enseñanza · Última prédica');
    expect(f.nativeElement.querySelector('app-franja')).toBeNull();
    expect(filas(f).length).toBe(PREDICAS.length - 1);
    expect(f.nativeElement.querySelector('.destacada__volver')).toBeNull();
    expect(f.nativeElement.querySelector('iframe')).toBeNull();
  });

  it('cambia la destacada al pulsar una fila y la anterior vuelve a la lista', async () => {
    const f = await crear();
    filas(f)[1].click();
    await f.whenStable();
    expect(titulo(f)).toBe(PREDICAS[2].titulo);
    expect(f.nativeElement.querySelector('.destacada__volver')).not.toBeNull();
    const textos = filas(f).map((b) => b.textContent ?? '');
    expect(textos.some((t) => t.includes(PREDICAS[0].titulo))).toBe(true);
    expect(textos.some((t) => t.includes(PREDICAS[2].titulo))).toBe(false);
    f.nativeElement.querySelector('.destacada__volver').click();
    await f.whenStable();
    expect(titulo(f)).toBe(PREDICAS[0].titulo);
  });

  it('muestra ocho filas y «Ver más» las amplía', async () => {
    const f = await crear();
    const ocultas = () => f.nativeElement.querySelectorAll('li[hidden]').length;
    const otras = PREDICAS.length - 1;
    expect(ocultas()).toBe(Math.max(0, otras - 8));
    expect(f.nativeElement.querySelector('.otras__contador').textContent).toContain(
      `Mostrando ${Math.min(8, otras)} de ${otras}`,
    );
    const boton = f.nativeElement.querySelector('.otras__ver-mas');
    if (otras > 8) {
      boton.click();
      await f.whenStable();
      expect(ocultas()).toBe(Math.max(0, otras - 16));
    } else {
      expect(boton).toBeNull();
    }
  });

  it('abre la prédica indicada en ?predica y cae a la última si no existe', async () => {
    const f = await crear('predica=' + PREDICAS[1].id);
    expect(titulo(f)).toBe(PREDICAS[1].titulo);
    const g = await crear('predica=no-existe');
    expect(titulo(g)).toBe(PREDICAS[0].titulo);
  });

  it('sigue los cambios de ?predica con el componente ya creado', async () => {
    const f = await crear();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/ensenanza?predica=' + PREDICAS[2].id);
    await f.whenStable();
    expect(titulo(f)).toBe(PREDICAS[2].titulo);
    await router.navigateByUrl('/ensenanza');
    await f.whenStable();
    expect(titulo(f)).toBe(PREDICAS[0].titulo);
  });

  it('lleva el foco al título tras elegir una fila', async () => {
    const f = await crear();
    const enfocar = vi.spyOn(HTMLElement.prototype, 'focus');
    filas(f)[0].click();
    await f.whenStable();
    await new Promise((r) => setTimeout(r));
    await f.whenStable();
    const titulo = f.nativeElement.querySelector('.destacada__titulo');
    expect(enfocar.mock.contexts).toContain(titulo);
    enfocar.mockRestore();
  });

  it('no deja aria-live en la destacada', async () => {
    const f = await crear();
    expect(f.nativeElement.querySelector('.destacada').hasAttribute('aria-live')).toBe(false);
    expect(f.nativeElement.querySelector('.otras__contador').getAttribute('aria-live')).toBe('polite');
  });

  it('deriva la fecha corta de la fecha larga', () => {
    expect(fechaCorta('11 de octubre de 2026')).toBe('11 oct 2026');
    expect(fechaCorta('20 de septiembre de 2026')).toBe('20 sep 2026');
    expect(fechaCorta(null)).toBe('');
  });
});
