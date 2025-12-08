import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[tmaAutofocus]',
  standalone: true,
})
export class AutofocusDirective implements AfterViewInit {
  private readonly _elementRef: ElementRef<HTMLElement> = inject(ElementRef<HTMLElement>);

  ngAfterViewInit(): void {
    queueMicrotask(() => this._elementRef.nativeElement.focus());
  }
}
