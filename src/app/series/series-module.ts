import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { SeriesList } from './series-list/series-list';

@NgModule({
  declarations: [SeriesList],
  imports: [CommonModule, HttpClientModule],
  exports: [SeriesList]
})
export class SeriesModule {}
