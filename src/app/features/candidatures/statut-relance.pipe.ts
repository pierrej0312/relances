import { Pipe, PipeTransform } from '@angular/core';
import { Candidature } from './candidature';

@Pipe({ name: 'statutRelance' })
export class StatutRelancePipe implements PipeTransform {
  transform(candidature: Candidature, aujourdHui: string): string {
    throw new Error('À implémenter (Mission 3)');
  }
}
