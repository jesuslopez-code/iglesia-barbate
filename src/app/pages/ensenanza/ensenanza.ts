import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faSpotify, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { faPlay } from '@fortawesome/free-solid-svg-icons';
import { StructuredDataPagina } from '../../core/seo/structured-data-pagina';
import { PiezaVideo } from '../../data/pieza-video';
import { PREDICAS } from '../../data/predicas.data';

const VISIBLES_AL_PRINCIPIO = 8;
const VISIBLES_POR_PULSACION = 8;

/** «11 de octubre de 2026» → «11 oct 2026». Si el texto no encaja se devuelve tal cual,
 *  para que añadir una prédica siga siendo solo una entrada más en `predicas.data.ts`. */
export function fechaCorta(fecha: string | null): string {
  const partes = fecha?.match(/^(\d{1,2}) de (\p{L}+) de (\d{4})$/u);
  return partes ? `${partes[1]} ${partes[2].slice(0, 3).toLowerCase()} ${partes[3]}` : (fecha ?? '');
}

@Component({
  selector: 'app-ensenanza',
  imports: [FaIconComponent],
  templateUrl: './ensenanza.html',
  styleUrl: './ensenanza.scss',
})
export class Ensenanza {
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly parametros = toSignal(inject(ActivatedRoute).queryParamMap);
  private readonly injector = inject(Injector);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly tituloRef = viewChild<ElementRef<HTMLElement>>('tituloDestacada');
  private readonly videoRef = viewChild<ElementRef<HTMLElement>>('videoDestacado');

  protected readonly iconoPlay = faPlay;
  protected readonly iconoYoutube = faYoutube;
  protected readonly iconoSpotify = faSpotify;
  protected readonly fechaCorta = fechaCorta;

  protected readonly ultima: PiezaVideo = PREDICAS[0];
  protected readonly visibles = signal(VISIBLES_AL_PRINCIPIO);
  protected readonly reproduciendo = signal(false);

  // La URL es la fuente de verdad: atrás/adelante y enlaces pegados también cambian la destacada.
  protected readonly destacada = computed(
    () => PREDICAS.find((p) => p.id === this.parametros()?.get('predica')) ?? this.ultima,
  );
  protected readonly esUltima = computed(() => this.destacada().id === this.ultima.id);
  protected readonly otras = computed(() => PREDICAS.filter((p) => p.id !== this.destacada().id));
  protected readonly mostradas = computed(() => Math.min(this.visibles(), this.otras().length));

  protected readonly caratulaUrl = computed(
    () => `https://img.youtube.com/vi/${this.destacada().youtubeId}/hqdefault.jpg`,
  );
  protected readonly youtubeUrl = computed(
    () => `https://www.youtube.com/watch?v=${this.destacada().youtubeId}`,
  );
  protected readonly reproductorUrl = computed<SafeResourceUrl>(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.destacada().youtubeId}?autoplay=1`,
    ),
  );

  constructor() {
    effect(() => {
      this.destacada();
      this.reproduciendo.set(false);
    });

    const datosEstructurados = inject(StructuredDataPagina);
    datosEstructurados.publicarVideos(PREDICAS);
    inject(DestroyRef).onDestroy(() => datosEstructurados.retirarVideos());
  }

  protected elegir(id: string): void {
    // replaceUrl: elegir una prédica no debe llenar el historial de entradas.
    void this.router
      .navigate([], {
        queryParams: { predica: id === this.ultima.id ? null : id },
        replaceUrl: true,
      })
      .then(() =>
        afterNextRender(
          () => {
            const sinAnimacion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            this.videoRef()?.nativeElement.scrollIntoView({
              behavior: sinAnimacion ? 'auto' : 'smooth',
              block: 'start',
            });
            this.tituloRef()?.nativeElement.focus({ preventScroll: true });
          },
          { injector: this.injector },
        ),
      );
  }

  protected reproducir(): void {
    this.reproduciendo.set(true);
  }

  protected verMas(): void {
    const primeraNueva = this.mostradas();
    this.visibles.update((n) => n + VISIBLES_POR_PULSACION);
    // El botón puede desaparecer con el foco encima: se lleva a la primera fila recién mostrada.
    afterNextRender(
      () => this.host.nativeElement.querySelectorAll<HTMLElement>('.fila')[primeraNueva]?.focus(),
      { injector: this.injector },
    );
  }
}
