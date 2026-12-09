import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-clm-demo',
  templateUrl: './clm-demo.component.html',
  styleUrls: ['./clm-demo.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClmDemoComponent {
  readonly active = signal(0);

  select(index: number): void {
    this.active.set(index);
  }

  step(delta: number, total: number): void {
    this.active.set((this.active() + delta + total) % total);
  }

  onKeydown(event: KeyboardEvent, total: number): void {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      this.step(1, total);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      this.step(-1, total);
    }
  }
}
